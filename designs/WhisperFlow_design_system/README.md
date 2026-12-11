WhisperFlow is a voice app that sits in every text field. The interface stays quiet so the user's words stay in focus: a dark, calm surface, soft cards, thin line icons and one violet accent. Build every screen from these tokens and components. Do not invent values.

## Content fundamentals

- Write like a person talking. Short sentences, plain words.
- Greet by first name: "Good afternoon, Mukit". Change the greeting with the time of day.
- Use sentence case everywhere. UPPERCASE appears only in `badge` pills such as "FREE" and "START HERE".
- Say "you" for the user and "WhisperFlow" for the product. No emoji. No exclamation marks.
- Name shortcuts with their key words: "Hold ⌘ Command + ⌥ Option and speak". Show each key in a `ShortcutKey`.
- Write the wake phrase in quotes: "Hey WhisperFlow".
- Real examples: "Speak naturally and WhisperFlow turns it into clean text." "Resets in 3 days." "If an organization with more than 30 people buys the organization plan, you get lifetime free."

## Visual foundations

**Color.** Dark is the primary theme; light is the same system with its own values. Page uses `bg`, the left navigation uses `sidebar`, cards use `surface`. Quiet controls use `surface-chip`. Text is `text`, with `text-muted` for descriptions and inactive labels. `accent` is the only brand color: use it for the single main action per view, the progress fill and the focus ring. Put `on-accent` text on an accent fill, never white in the dark theme. Status colors `success`, `warning` and `danger` always come with a word or an icon.

**Type.** One family, `sans` (SF Pro on Mac, Inter or the system font elsewhere). Use only the styles in the type scale: `greeting` once per page, `title` for sections, `card-title` for cards and rows, `body` for descriptions, `body-strong` for buttons and keys, `label` for small captions, `badge` for pills.

**Space and layout.** Use the spacing steps only. The shell is a fixed 260px sidebar on the left and a scrolling main area on the right. Main area padding is `space-12` top and `space-10` sides; content is centered with a 1000px maximum width. Cards sit in a two column grid with `space-5` between them. Sections are `space-10` apart. Leave generous empty space.

**Shape.** Cards and list panels use `radius-xl`. Buttons, nav items and keys use `radius-md`. Icon tiles and the usage card use `radius-lg`. Badges and round arrow buttons use `radius-pill`.

**Borders and depth.** Flat. A 1px `border` hairline and a different fill set one surface apart from another. No drop shadows, no gradients.

**Motion.** Short and gentle: 150 to 200ms fades and color changes, a 1px lift on card hover. No bouncing, no looping decoration.

**States.** Hover on a card moves `surface` to `surface-hover`. Hover on a chip or quiet button moves `surface-chip` to `surface-chip-hover`. Hover on an accent fill moves `accent` to `accent-hover`. The active nav item gets a `surface` fill with a `border` hairline. Focus is a solid 2px `accent` outline with 2px offset on every interactive element.

**Imagery.** None in the interface chrome. Tutorial cards use flat tints, not photos or gradients.

## Iconography

Thin line icons: 24px grid, 1.5px stroke, round caps and joins, drawn in `currentColor`. Show them at 20px in navigation and 22px inside an icon tile. The `Icon` component carries the set used in the product (home, history, apps, settings, mic, command, gift, building, play, chevrons). Lucide at 1.5px stroke is the closest outside set; it is a stand in, so prefer `Icon`. Never use emoji as icons. The glyphs ⌘ and ⌥ appear only inside `ShortcutKey`.

No logo file was supplied. Set the name "WhisperFlow" in `card-title` weight with no mark until the team provides one. Do not draw a logo.

## Components

`Button`, `ShortcutKey`, `Card`, `ModeCard`, `ListRow`, `NavItem`, `UsageMeter`, `Badge`, `TutorialCard`, `Icon`. Each has a guideline and a live preview. To apply the system to an existing product, read the "Applying to an existing product" section first.
