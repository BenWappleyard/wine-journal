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
- no shop shadow beside or under the bottle (grey, steadily-darkening pixels are peeled off up to the
  bottle's sharp edge; flat-toned labels are left alone).
When changing the cut-out, test with a packshot that has a soft drop shadow and a white/cream label that
touches the bottle's edge, and bump `TIDY_VERSION` so existing wines are re-cut once.
