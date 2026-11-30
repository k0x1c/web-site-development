# Workshop 5 – Responsive Design

Basics of responsive web design: a flexible layout, a responsive image, media queries and a navigation bar that collapses into a menu button on small screens.

## Objectives

- Build a layout with two columns on larger screens and one column on small screens
- Make an image resize automatically to fit its container
- Change styles based on the screen width with media queries
- Create a navigation bar that collapses into a menu button on small screens
- Test the design at different screen sizes with the browser's developer tools

## Prerequisites

- Workshops 1–4 (HTML, CSS, advanced CSS, page layout)
- A web browser with developer tools (F12)

## Files

| File | Contents |
| --- | --- |
| `index.html` | The workshop page, with one section per task |
| `styles.css` | All styles; each task has its own commented block |
| `script.js` | Opens and closes the menu on small screens |
| `images/skyline.svg` | Illustration used in the responsive image task |

## Tasks

- [x] **Task 1 – Responsive layout:** `.responsive-container` uses Flexbox with `flex-wrap: wrap`; the two `.column` elements sit side by side and become one column at 600px or narrower (`flex: 100%`)
- [x] **Task 2 – Responsive image:** `.responsive-image` uses `max-width: 100%` and `height: auto`
- [x] **Task 3 – Media queries:** `.media-query-box` is light coral at 600px or narrower and light blue at 601px or wider
- [x] **Task 4 – Responsive navigation bar:** at 600px or narrower the `.nav-list` is hidden and the `.menu-toggle` button is shown; clicking the button opens and closes the menu
- [x] **Task 5 – Testing:** tested in the browser's responsive design mode at phone (375px), tablet (768px) and desktop (1280px) widths

## Viewing the page

Open `index.html` in a browser, or visit the workshop's GitHub Pages address (`.../WS05/`). Press F12 and turn on the device toolbar to try different screen sizes.
