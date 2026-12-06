# Workshop 6 – Bootstrap

Building a responsive, styled page quickly with the Bootstrap 5.3 front-end framework: a navbar, the grid system, buttons, a card and alerts.

## Objectives

- Include Bootstrap in a page from the CDN
- Add a responsive navbar that collapses into a menu button on small screens
- Use the Bootstrap grid for a layout with three columns on larger screens and one column on small screens
- Style buttons, a card and alerts with Bootstrap classes

## Prerequisites

- Workshops 1–5 (HTML, CSS, page layout, responsive design)
- The [Bootstrap 5.3 documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

## Files

| File | Contents |
| --- | --- |
| `index.html` | The workshop page; Bootstrap 5.3.0 CSS and JavaScript are loaded from the jsDelivr CDN |
| `images/card.svg` | Illustration used in the card |

## Tasks

- [x] **Getting started:** Bootstrap CSS is linked in the `<head>` and the Bootstrap JavaScript bundle is loaded before `</body>`
- [x] **Task 1 – Responsive navbar:** `navbar navbar-expand-lg` with a brand, a toggler button and collapsible links
- [x] **Task 2 – Grid layout:** `container` > `row` > three `col-md-4 col-12` columns (three columns from the `md` breakpoint up, one column below it)
- [x] **Task 3 – Buttons:** `btn-primary`, `btn-secondary` and `btn-success`, plus other variants (danger, warning, info, dark, outline, small and large)
- [x] **Task 4 – Card:** a `card` (18rem wide) with `card-img-top`, `card-title`, `card-text` and a button
- [x] **Task 5 – Alerts:** `alert-warning` with `role="alert"`, plus success, danger and info alerts

## Viewing the page

Open `index.html` in a browser (an internet connection is needed for Bootstrap), or visit the workshop's GitHub Pages address (`.../WS06/`). Make the window narrow to see the navbar collapse and the grid switch to one column.
