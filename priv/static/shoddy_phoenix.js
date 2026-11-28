// The functions of ShoddyPhoenix for the browser.
//
// Import this file into the JavaScript of a Phoenix application. The guide
// "Keep a details element open" tells how. This file has no dependencies,
// and it needs no build step.

/**
 * Keeps a details element open when LiveView changes the page.
 *
 * A person opens a details element, and the browser sets its attribute
 * `open`. The server does not know this. Thus the next render of the server
 * has no `open`, and LiveView closes the element. This function copies the
 * open state to the new render.
 *
 * Give this function to the option `dom.onBeforeElUpdated` of `LiveSocket`.
 * LiveView calls it before it changes each element of the page.
 *
 * Give each details element an id. Without an id, LiveView can replace the
 * element, and this function does not see the old element.
 *
 * @param {Element} from The element on the page.
 * @param {Element} to The element of the new render.
 * @returns {void}
 */
export function keepDetailsOpen(from, to) {
  if (from instanceof HTMLDetailsElement && to instanceof HTMLDetailsElement && from.open) {
    to.open = true
  }
}
