# Sucellus — notes for working on this app

## Top of the screen must match the page (Ben's standing rule)
The strip behind the iPhone clock and the iOS top-edge fade are painted from the theme colour and the
page background, not from the screen being shown. If they don't match, the top of the screen shows the
wrong colour ("the fade issue").

- `matchTopToScreen()` in index.html copies the active screen's background into the theme-color metas and
  the html/body background. It runs from `navigate()` and both `showScreenNow()`s.
- Any new screen, overlay or way of switching screens must call it (or keep going through those functions).
- Give every screen a solid background colour of its own, so there is something to copy.
- When restyling a screen's background (e.g. dark mode for other pages), check its top on the phone.

## Bottle shots must be clean cut-outs (Ben's standing rule)
`tidyBottle()` cuts every web bottle shot out of the shop's background. It must leave only the bottle:
- no pale outline from the background (the edge band is faded and darkened);
- no shop shadow cast to one side of the bottle (a grey, steadily-darkening band up to the bottle's sharp
  edge is removed only when it appears on one side of a row and not the other, so grey/clear glass, which
  shades the same on both sides, is kept; flat-toned labels are left alone).
- Never at the cost of the bottle itself: if in doubt, keep pixels. A peel that ate clear bottles looked
  "very broken" to Ben (v5).
When changing the cut-out, test with a packshot that has a soft drop shadow and a white/cream label that
touches the bottle's edge, and bump `TIDY_VERSION` so existing wines are re-cut once.
