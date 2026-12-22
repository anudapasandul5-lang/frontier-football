/* Opening /page#section directly: the browser jumps to the section, then
   ScrollTrigger's refresh on load can restore a scroll position it cached
   before that jump (0), leaving the reader at the top. Jump again, but only
   from the very top, so a reader who has moved is never pulled back. */
export function landOnHash(win: Window) {
  const id = win.location.hash.slice(1);
  if (!id || win.scrollY > 0) return;
  win.document.getElementById(id)?.scrollIntoView();
}
