// Reads a clip and decodes single pictures of it, forward as quickly as backward. The browser's own player is made for playing forward:
// asked to go back, some browsers show nothing until the scrolling stops.

/** HEVC, in which the fine clips are: half as large as H.264 at the same quality, but not every browser can decode it. */
const FINE = 'hvc1.1.6.L153.B0';

export const canBeFine = async () => Boolean(globalThis.VideoDecoder
	&& (await VideoDecoder.isConfigSupported({codec: FINE, codedWidth: 2560, codedHeight: 1440}).catch(() => ({}))).supported);

const read = (view, at) => view.getUint32(at);
const nameOf = (view, at) => String.fromCharCode(...new Uint8Array(view.buffer, at, 4));

/** The part of an MP4 file with this path of names, as [where its inside begins, where it ends]. */
const find = (view, path, from = 0, to = view.byteLength) => {
	for (let at = from; at < to; at += read(view, at)) {
		if (nameOf(view, at + 4) !== path[0]) continue;
		const inside = [at + 8, at + read(view, at)];
		return path.length > 1 ? find(view, path.slice(1), ...inside) : inside;
	}
};

/** Where every picture lies in the file, which of them are whole ones, and what the decoder has to know. */
const readClip = bytes => {
	const view = new DataView(bytes), table = name => find(view, ['moov', 'trak', 'mdia', 'minf', 'stbl', name])[0] + 4;
	const [format] = find(view, ['moov', 'trak', 'mdia', 'minf', 'stbl', 'stsd']), entry = format + 8;
	const about = name => find(view, [name], entry + 86, entry + read(view, entry)), [setup, setupEnd] = about('avcC') ?? about('hvcC');
	const sizes = table('stsz'), count = read(view, sizes + 4), wholes = table('stss'), places = table('stco'), runs = table('stsc');
	const starts = new Set(Array.from({length: read(view, wholes)}, (_, i) => read(view, wholes + 4 + i * 4) - 1));
	const pictures = [];
	for (let chunk = 0, run = 0; chunk < read(view, places); chunk++) {
		if (run + 1 < read(view, runs) && read(view, runs + 4 + (run + 1) * 12) === chunk + 1) run++;
		let at = read(view, places + 4 + chunk * 4);
		for (let i = read(view, runs + 8 + run * 12); i > 0 && pictures.length < count; i--) {
			const size = read(view, sizes + 8 + pictures.length * 4);
			pictures.push({data: new Uint8Array(bytes, at, size), whole: starts.has(pictures.length)});
			at += size;
		}
	}
	const hex = [1, 2, 3].map(i => view.getUint8(setup + i).toString(16).padStart(2, '0')).join('');
	const codec = nameOf(view, entry + 4) === 'avc1' ? `avc1.${hex}` : FINE;
	return {pictures, width: view.getUint16(entry + 32), height: view.getUint16(entry + 34),
		setup: {codec, description: new Uint8Array(bytes, setup, setupEnd - setup), optimizeForLatency: true}};
};

/** How long a group of pictures may take before this counts as not working, in milliseconds. */
const PATIENCE = 2500;

/** Opens a clip for showing on a canvas. It fails where the browser can't do this. */
export const openClip = async (bytes, canvas) => {
	const {pictures, width, height, setup} = readClip(bytes);
	const works = globalThis.VideoDecoder && (await VideoDecoder.isConfigSupported(setup)).supported;
	if (!works) throw new Error('Single pictures of this clip can’t be decoded here');
	canvas.width = width;
	canvas.height = height;
	const pen = canvas.getContext('2d', {alpha: false});
	// A whole picture and those that build on it can only be decoded together.
	const groups = [];
	pictures.forEach((one, i) => { if (one.whole) groups.push([]); groups.at(-1).push(i); });
	const groupOf = new Map(groups.flatMap((group, g) => group.map(i => [i, g])));
	const ready = new Map();
	let decoder, busy = false, wanted = 0, way = 1, shown = -1, broken;

	const keep = made => {
		ready.get(made.timestamp)?.close();
		ready.set(made.timestamp, made);
		draw();
	};
	/** The group that is needed now, and then the next one on the way. */
	const needed = () => [groupOf.get(wanted), groupOf.get(wanted) + way];
	const draw = () => {
		let best;
		for (const i of ready.keys()) if (best === undefined || Math.abs(i - wanted) < Math.abs(best - wanted)) best = i;
		if (best === undefined || best === shown || (shown >= 0 && Math.abs(shown - wanted) <= Math.abs(best - wanted))) return;
		if (!canvas.width) Object.assign(canvas, {width, height});
		pen.drawImage(ready.get(best), 0, 0);
		shown = best;
	};
	const fill = async () => {
		if (busy || broken) return;
		const next = needed().find(g => groups[g] && !groups[g].every(i => ready.has(i)));
		if (next === undefined) return;
		busy = true;
		for (const [i, one] of ready) if (!needed().includes(groupOf.get(i))) { one.close(); ready.delete(i); }
		try {
			if (!decoder || decoder.state === 'closed') {
				decoder = new VideoDecoder({output: keep, error: error => { broken = error; }});
				decoder.configure(setup);
			}
			for (const i of groups[next]) {
				const {whole, data} = pictures[i];
				decoder.decode(new EncodedVideoChunk({type: whole ? 'key' : 'delta', timestamp: i, data}));
			}
			await Promise.race([decoder.flush(), new Promise((_, failed) => setTimeout(failed, PATIENCE, new Error('Decoding takes too long')))]);
		} catch (error) {
			// Resting closes the decoder on purpose.
			if (decoder) broken = error;
		}
		busy = false;
		if (decoder) fill();
	};
	return {
		count: pictures.length,
		/** Shows the picture with this number, or the nearest one there is until it has been decoded. Says whether that works. */
		show(number) {
			if (number !== wanted) way = Math.sign(number - wanted);
			wanted = number;
			draw();
			fill();
			return !broken;
		},
		/** Gives the memory back while nobody sees the clip. The canvas is part of that, because phones only allow so much of them. */
		rest() {
			for (const one of ready.values()) one.close();
			ready.clear();
			const old = decoder;
			decoder = undefined;
			canvas.width = canvas.height = 0;
			shown = -1;
			if (old && old.state !== 'closed') old.close();
		},
	};
};
