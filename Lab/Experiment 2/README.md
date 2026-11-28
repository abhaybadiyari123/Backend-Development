# Experiment 2 - Create a Web Page with All Types of Cascading Style Sheets

## Aim
To understand and demonstrate the main ways of applying CSS to HTML and use CSS selectors, layouts, responsive design, transitions and animations.

## Files in this project
- `index-external.html` - External CSS demonstration.
- `styles.css` - Separate stylesheet linked with `<link>`.
- `index-internal.html` - Internal CSS using a `<style>` tag.
- `index-inline.html` - Inline CSS using the `style` attribute.
- `index-selectors.html` - Common CSS selector demonstrations.
- `index-layout.html` - Flexbox, Grid and responsive layout.
- `index-animations.html` - CSS transitions and `@keyframes` animation.

## What is used in this experiment

### 1. HTML
Basic HTML structure is used: `html`, `head`, `body`, headings, paragraphs, sections, divs, links and inputs.

### 2. Three types of CSS
- **Inline CSS:** written directly inside an element with `style="..."`. It has high specificity and is useful for quick styling of individual elements.
- **Internal CSS:** written inside `<style>` in the `<head>`. It is useful for styling one page.
- **External CSS:** written in a separate `.css` file and connected using `<link rel="stylesheet" href="styles.css">`. It is the recommended approach when styles need to be reused and maintained easily.

### 3. CSS selectors
The experiment uses/demonstrates element, class, ID, descendant/child or combined selectors, attribute selectors, pseudo-classes such as `:hover`, and pseudo-elements such as `::before`.

### 4. CSS box model
Every element can be understood as: **Content -> Padding -> Border -> Margin**. Properties such as padding, border, margin, width and `box-sizing` are used to control layout.

### 5. Specificity
CSS rules compete according to specificity. Inline styles have very high priority; ID selectors are stronger than class selectors, and class selectors are stronger than normal element selectors.

### 6. Flexbox
`display: flex` is used for one-dimensional layouts. Properties demonstrated include `gap`, `flex-wrap`, `flex-direction`, and flexible items.

### 7. CSS Grid
`display: grid` and `grid-template-columns` are used for two-dimensional layouts with rows and columns.

### 8. Responsive design
`@media` queries change layouts for smaller screen sizes so pages work better on mobile devices.

### 9. Transitions and animations
`transition` creates smooth changes, for example on hover. `@keyframes` with `animation` creates multi-step/repeating movement.

## What I learned from this experiment
After completing this experiment, I learned:
1. How Inline, Internal and External CSS are written and when each one should be used.
2. How to connect an external stylesheet to an HTML page.
3. How element, class, ID, attribute, pseudo-class and pseudo-element selectors target HTML elements.
4. How CSS specificity affects which style is finally applied.
5. How the CSS box model controls spacing and size using content, padding, border and margin.
6. How Flexbox can arrange components in one dimension and CSS Grid can create two-dimensional page layouts.
7. How media queries make a web page responsive on different screen sizes.
8. How transitions and keyframe animations make a page interactive and visually smoother.
9. Why external CSS is generally easier to reuse and maintain for larger websites.
10. How these CSS skills can be used with backend-generated pages such as admin panels, templates, error pages and documentation.

## How to run
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Open any `.html` file directly in Chrome/Edge/Firefox, or use the VS Code **Live Server** extension.
4. Start with `index-external.html`.
5. No Python, database, server, package installation or internet connection is required for these examples.

## Expected result
The pages demonstrate the three CSS methods along with selectors, Flexbox, Grid, responsive design, transitions and animations.

## Viva quick points
- CSS stands for Cascading Style Sheets.
- Inline CSS uses the `style` attribute.
- Internal CSS uses the `<style>` tag.
- External CSS uses a separate `.css` file linked with `<link>`.
- `.` selects a class and `#` selects an ID.
- Flexbox is mainly one-dimensional; Grid is two-dimensional.
- A media query is used for responsive design.
- A pseudo-class represents a state such as `:hover`.
- A pseudo-element styles a part of an element, such as `::before`.
- `@keyframes` defines stages of a CSS animation.
