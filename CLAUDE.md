# Sucellus — notes for working on this app

## Dark everywhere (Ben's standing rule)
The whole app uses the cellar's dark palette (`:root` tokens). The old light palette lives only in
`.daylight`, switched on for a wine's page by the drawn lantern button. New screens and drawers must be
dark by default; buttons are clear frosted glass with the gradient glass edge, never colour fills.

## Top of the screen must match the page (Ben's standing rule)
The strip behind the iPhone clock and the iOS top-edge fade are painted from the theme colour and the
page background, not from the screen being shown. If they don't match, the top of the screen shows the
wrong colour ("the fade issue").

- `matchTopToScreen()` in index.html copies the active screen's background into the theme-color metas and
  the html/body background. It runs from `navigate()` and both `showScreenNow()`s.
- Any new screen, overlay or way of switching screens must call it (or keep going through those functions).
- Give every screen a solid background colour of its own, so there is something to copy.
- A screen whose background changes in place (the wine page's lantern, `setLantern()`) must call it too;
  `matchTopToScreen()` reads the wine page's `--ground` token so it gets the target colour, not a mid-fade one.
- When restyling a screen's background (e.g. dark mode for other pages), check its top on the phone.

## Bottle-shot cut-out: leave it alone unless Ben asks
`tidyBottle()` cuts web bottle shots out of the shop's background (flood from the edges, standard frame).
Trials to soften the pale outline and remove shop shadows (TIDY_VERSION 4–6) looked "very broken" to Ben
and were dropped; v7 is the plain v3 cut-out again. Don't add edge or shadow processing unprompted.
If it's ever revisited: never at the cost of the bottle itself (clear/grey glass shades like a shadow),
test on real packshots, and bump `TIDY_VERSION` so existing wines are re-cut once.
