# Applying to an existing product

Follow this order. Change how things look, never how they work. Keep every route, prop, ID, event handler and data call as it is.

## 1. Inventory what exists

Search the product for where its visual values live: CSS variables, theme files, a Tailwind or styled components theme, and hardcoded hex, rgb, px and font values in components. List them by role (page background, card, text, border, primary action, and so on) before editing anything.

## 2. Add the tokens once

Create one token file loaded before every other stylesheet and paste this block. It is the only place a color, space or radius value may be written. Dark is the default; set `data-theme="light"` on the root element to switch.

```css
:root, [data-theme="dark"] {
  --bg: #15171c;
  --sidebar: #1b1d22;
  --surface: #1e2027;
  --surface-hover: #23262e;
  --surface-chip: #2b2e37;
  --surface-chip-hover: #343843;
  --border: #ffffff14;
  --text: #ffffff;
  --text-muted: #9a9da6;
  --accent: #8b7cf6;
  --accent-hover: #a094f8;
  --accent-soft: #8b7cf629;
  --on-accent: #15171c;
  --success: #34d399;
  --warning: #f5b544;
  --danger: #f26b6b;
}
[data-theme="light"] {
  --bg: #f6f6f8;
  --sidebar: #ecedf1;
  --surface: #ffffff;
  --surface-hover: #f3f3f6;
  --surface-chip: #ecedf1;
  --surface-chip-hover: #e1e3e9;
  --border: #00000014;
  --text: #15171c;
  --text-muted: #5e616b;
  --accent: #5b49d6;
  --accent-hover: #4b39c4;
  --accent-soft: #5b49d61f;
  --on-accent: #ffffff;
  --success: #0f7b55;
  --warning: #8a5a00;
  --danger: #c23838;
}
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-pill: 999px;
  --font-sans: -apple-system, "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif;
}
```

Map the same values into the product's own theme layer if it has one (a Tailwind `theme.extend`, a styled components theme, a native theme object), pointing each name at the variable above.

## 3. Map old values to new roles

Replace each old value by its role, never by a nearest color:

| Role in the product | Use |
| --- | --- |
| Page or window background | `bg` |
| Sidebar or navigation panel | `sidebar` |
| Card, panel, popover | `surface` |
| Card hover | `surface-hover` |
| Chip, key, quiet button, progress track | `surface-chip` |
| Hairline border or divider | `border` |
| Main text, icons | `text` |
| Secondary text | `text-muted` |
| Main action fill, focus ring, progress fill | `accent` |
| Text on an accent fill | `on-accent` |
| Success, warning, error | `success`, `warning`, `danger` |

## 4. Replace in this order

1. App shell: sidebar width 260px, main area padding and the 1000px content width.
2. Typography: set the font family and move every text to one of the type styles.
3. Cards and list panels: `Card`, `ModeCard`, `ListRow`.
4. Controls: `Button`, `ShortcutKey`, `Badge`.
5. Navigation: `NavItem` for each existing module. Keep the product's own module names and order.
6. Meters and extras: `UsageMeter`, `TutorialCard`.
7. Icons: swap to `Icon` or the stand in set at a 1.5px stroke.

If the product has its own component library, restyle its components to match the guideline of the matching one here. Do not add new dependencies just to match a look.

## 5. Rules while editing

- No hex, rgb or hsl values outside the token file. No raw pixel sizes for space or radius; use the steps.
- No gradients, no drop shadows, no emoji, no new accent colors.
- One `accent` primary action per view.
- Keep status colors paired with a word or an icon.
- Do not rename features, routes or copy unless the content fundamentals ask for it (sentence case, plain words).

## 6. Check before you finish

- Open every screen in dark and in light. Nothing may vanish into its background.
- Body text meets 4.5 to 1 on its surface; large text and icons meet 3 to 1.
- Tab through each screen: every control shows the 2px `accent` focus outline.
- Search the code for leftover hardcoded colors and old font names.
- Report what you changed, what you left alone and any place where the product's structure stopped you.
