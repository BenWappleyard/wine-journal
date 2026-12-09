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
