extends "res://tools/check/take_picture.gd"
## Records one of the camera flights that scrolling plays on the website, picture by picture. record_flights.sh calls it for every flight in
## flights.json, and README.md says how to change them.
## FLIGHT  its name in flights.json
## FRAMES  the folder for the pictures
## EVERY   records only every so many pictures, for a quick look

const Graphics := preload("res://app/settings/graphics.gd")
const WorldPlan := preload("res://rules/worlds/world_plan.gd")
const Seasons := preload("res://map/sky/seasons.gd")

## How much time passes in the game from one picture to the next, in frames. What comes up on the way needs a moment to do so.
const PACE := 2
## The view is as wide as this in flights.json, and 16:9. A window of another size shows the same part of the map, and an upright one for
## phones shows the middle of it.
const WIDTH := 1440.0
## The game stops for what is still being put up, but at most so many frames a picture.
const PATIENCE_FRAMES := 240

var _flight := {}


func _initialize() -> void:
	var all: Array = JSON.parse_string(FileAccess.get_file_as_string("res://tools/website/flights.json"))
	for one: Dictionary in all:
		if one.name == _asked("FLIGHT", ""):
			_flight = one
			if _asked("PHONE", "") != "":
				_flight.merge(one.get("phone", {}), true)
	assert(not _flight.is_empty(), "No such flight")
	# take_picture.gd sets everything up, and lets _fight() do something before it takes its own picture.
	OS.set_environment("BATTLE", "1")
	super()


func _open(main: Node, _what: String) -> void:
	# Every dot of the window, also where the level would draw fewer. SET in record_flights.sh can't say this, because it reads 100 as a number.
	if _asked("LEVEL", "") == "highest":
		Settings.choose("resolution", "100")
		Graphics.draw_with(root, 1.0)
	var plan := WorldPlan.new()
	plan.title = "-"
	plan.play_as(_flight.get("home", "BRA"))
	var empires: Dictionary = _flight.get("empires", {})
	for holder: String in empires:
		for land: String in empires[holder]:
			plan.give(land, holder)
	main.builder_page.start(plan.to_save())
	main.match_screen.clicks.on_country(_flight.get("click", ""))
	main.ui.visible = _flight.get("interface", false)
	main.map.labels.visible = _flight.get("names", false)
	main.map.markers.visible = _flight.get("names", false)
	main.map.landscape.planes.visible = _flight.get("planes", true)


func _look(_camera: Node) -> void:
	pass


func _fight(main: Node, _seconds: float) -> void:
	_show(main, 0.0)
	await _catch_up(main.map.landscape)
	for i in ARRIVE_FRAMES:
		await process_frame
	await _catch_up(main.map.landscape)
	RenderingServer.render_loop_enabled = true
	var count := int(_flight.pictures)
	var every := int(_asked("EVERY", "1"))
	for picture in range(0, count, every):
		for i in PACE * every:
			_show(main, maxf(picture - 1.0 + float(i + 1) / PACE / every, 0.0) / (count - 1))
			RenderingServer.render_loop_enabled = i == PACE * every - 1
			await _frame()
		await _settle(main)
		root.get_texture().get_image().save_jpg(_asked("FRAMES", "/tmp") + "/%04d.jpg" % (picture / every), 0.97)
	print("Flight: ", _flight.name)


## Waits for houses, trees and streets that are only just coming into sight, while the world stands still.
func _settle(main: Node) -> void:
	Engine.time_scale = 0.0
	for i in PATIENCE_FRAMES:
		if main.map.landscape.is_settled():
			break
		await _frame()
	await _frame()
	Engine.time_scale = 1.0


## Puts the camera, the sun and the season where they belong after this part of the flight.
func _show(main: Node, part: float) -> void:
	var camera: Node = main.map.camera
	var eased := lerpf(part, smoothstep(0.0, 1.0, part), 0.6)
	var view: Vector2 = camera.get_viewport_rect().size
	var wide := maxf(view.x / WIDTH, view.y * 16.0 / 9.0 / WIDTH)
	var near: float = _flight.zoom[0]
	var close: float = _flight.zoom[1]
	# Coming closer looks even if the picture grows by the same factor in every moment.
	var zoom := exp(lerpf(log(near), log(close), eased))
	# And straight if the goal stays on its line across the screen.
	var along := eased if is_equal_approx(near, close) else (1.0 / near - 1.0 / zoom) / (1.0 / near - 1.0 / close)
	camera.flights.forget_goal()
	camera.zoom = Vector2.ONE * zoom * wide
	camera.position = _place(_flight.from).lerp(_place(_flight.to), along)
	camera.apply()
	main.map.hours.set_time(fposmod(_between(_flight.get("time", [[0, 0]]), part), 1.0))
	var sky: RefCounted = main.map.landscape.sky
	if _flight.has("clouds"):
		sky.lend_clouds(_between(_flight.clouds, part))
	if _flight.has("sky"):
		sky.thin_weather(_between(_flight.sky, part))
	sky.lend_weather(_between(_flight.get("shower", [[0, 0]]), part), _between(_flight.get("lights", [[0, 0]]), part))
	if _flight.has("season"):
		main.map.seasons.lend_season(Seasons.SPRING)
		main.map.seasons._show_year(_between(_flight.season, part) + 0.4)


func _place(at: Array) -> Vector2:
	return Vector2(at[0], at[1])


## The value at this part of the flight, from a list of [part, value].
static func _between(steps: Array, part: float) -> float:
	for i in range(1, steps.size()):
		if part < steps[i][0]:
			return lerpf(steps[i - 1][1], steps[i][1], smoothstep(steps[i - 1][0], steps[i][0], part)) if part > steps[i - 1][0] else float(steps[i - 1][1])
	return steps[-1][1]
