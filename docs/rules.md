# What the pages have to say

The App Store asks for some of these pages, and App Store Connect links to them. So their addresses stay, and each keeps saying what it must:

| Page | Linked as | Must have |
| --- | --- | --- |
| `#support` | Support URL | a way to reach the developer that really works |
| `#privacy` | Privacy Policy URL, User Privacy Choices URL, and from the game's settings | which data is collected and how, what it is used for, who else gets it, how long it is kept, and how to have it deleted |
| `#age` | Age Suitability URL | what parents should know: conflict without blood, real countries, no chat, no purchases |
| `#accessibility` | Accessibility URL | only what the released version can do. It should agree with what is ticked in App Store Connect. Not Voice Control, before the owner has tried it, and no remote for Apple TV: that version needs a controller |
| `#copyright` | Copyright URL | who owns the game, and the licences of what others made |
| the home page | Marketing URL | the game |

## Promises
**The privacy policy has to be true.** It says that the game collects nothing, that Game Center belongs to Apple, and that messages from the contact form go through Web3Forms. If the game or the website ever sends data anywhere else, change the policy first, and the answers about privacy in App Store Connect with it. That is also why there are no statistics, no cookies and no fonts or scripts from other servers here.

## The contact form
[Web3Forms](https://web3forms.com) delivers the messages to the owner's mailbox. The key in `data/contact.json` only says which mailbox, and may be public. The owner has set Web3Forms to delete messages after seven days, as the policy says: that setting and the sentence belong together. The field `botcheck` is a trap for spam.

## Apple
- The website has a style of its own, the game's. It doesn't imitate Apple's website, and uses no Apple logo, no Apple font and no pictures of Apple devices.
- "Mac", "iPhone", "iPad", "Apple TV", "macOS", "iOS", "iPadOS", "tvOS", "App Store" and "Game Center" are written like that. The line about trademarks is `notice` in `data/site.json`.
- Don't say that the game is out, or what it costs, before it is.

- The section about platforms says that the game is being made for them and tested. Change that at the release. The privacy policy and the support page still speak of the Mac alone, and need the other devices then.

## Everyone
WCAG 2.2 AA is the least. Words on pictures lie on a dark gradient or in a box, buttons are at least 44 points high, and nothing moves for those who don't want that.
