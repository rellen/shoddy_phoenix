# Keep a details element open

This guide keeps a `<details>` element open when LiveView renders the page
again. It uses the JavaScript function `keepDetailsOpen` of the file
`priv/static/shoddy_phoenix.js`.

A page often puts a form into a `<details>` element, which is closed at
first. A person opens the element, and the browser sets its attribute
`open`. The server does not know this. Thus the next render has no `open`,
and LiveView closes the element. The person then loses the view of the
form. For example, this occurs when a form shows its errors.

A test of a LiveView does not find this problem. The test reads the HTML of
the server, and the browser does not change that HTML. Only a test in a
browser finds it.

## Import the function

A new Phoenix application gives esbuild the directory `deps` as a path for
imports. The option `NODE_PATH` in `config/config.exs` does this. Thus
`assets/js/app.js` can import the file of the dependency:

```javascript
import {keepDetailsOpen} from "shoddy_phoenix/priv/static/shoddy_phoenix.js"
```

The file `priv/static/shoddy_phoenix.d.ts` gives the types for TypeScript.

## Give the function to the LiveSocket

Give the function to the option `dom.onBeforeElUpdated`:

```javascript
let liveSocket = new LiveSocket("/live", Socket, {
  params: {_csrf_token: csrfToken},
  dom: {onBeforeElUpdated: keepDetailsOpen}
})
```

If the application has its own function for that option, call both
functions:

```javascript
let liveSocket = new LiveSocket("/live", Socket, {
  params: {_csrf_token: csrfToken},
  dom: {
    onBeforeElUpdated: (from, to) => {
      keepDetailsOpen(from, to)
      keepFocus(from, to)
    }
  }
})
```

## Give each details element an id

LiveView finds the same element in the new render by its id. Without an id,
a change above the element, such as a new paragraph with an error, can
make LiveView replace the element. LiveView then does not call the function
for the old element, and the new element is closed:

```heex
<details id="new-note">
  <summary>Add a note</summary>
  <.form for={@form} phx-submit="save">
    ...
  </.form>
</details>
```

## Another way for one element

LiveView has the function `Phoenix.LiveView.JS.ignore_attributes/1`. It
tells LiveView not to change an attribute of one element:

```heex
<details id="new-note" phx-mounted={JS.ignore_attributes("open")}>
```

That way needs the attribute on each element. It also stops the server
when the server opens the element. `keepDetailsOpen` operates on each
`<details>` element of the page, and the server can still open one.

## Close the element from the server

The function never closes an element that a person opened. To close the
element after an action, give the element a new id, or navigate to the page
again. For example, `push_navigate/2` renders the page with each element in
its first state.
