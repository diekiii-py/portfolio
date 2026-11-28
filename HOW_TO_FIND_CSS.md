# How to Find & Change CSS

## Quick Solution: Use CSS_FINDER.html

Open `CSS_FINDER.html` in your browser. It lets you search for any element, class, or property and shows you all the CSS rules that apply to it.

**Examples:**
- Search: `project-card margin` → shows all margin rules for project cards
- Search: `wrapper padding` → shows all padding variations
- Search: `button color` → shows all button color rules
- Search: `.hero-shape` → shows all hero shape rules

---

## Understanding the CSS File Structure

Your `main.css` file is organized like this:

```
1. Imports & reset
2. Basic styles (html, body)
3. Typography (h1, h2, h3, etc)
4. Components (.buttons, .wrapper, etc) - all variations
5. Major sections (#header, #footer, #banner, etc)
6. Specific features (creative tiles, carousel, etc)
7. Responsive breakpoints (@media queries)
   - 1680px breakpoint
   - 1280px breakpoint  
   - 980px breakpoint
   - 840px breakpoint
   - 736px breakpoint
```

The issue: **A single element's rules are split across all these breakpoints**, so if you have an element with 3 classes, you need to look in multiple places.

---

## Finding Margins, Padding, or Other Properties

### Manual Method (Without CSS_FINDER):

1. Open `assets/css/main.css` in VS Code
2. Press Ctrl+F and search for the class name (e.g., `.project-card`)
3. You'll find the base style
4. Then search for `@media screen and (max-width:` and look for the same class inside each breakpoint

### Fast Method (Recommended):

**Use CSS_FINDER.html:**
1. Open `CSS_FINDER.html` in your browser
2. Type what you're looking for
3. All CSS rules appear instantly, from all breakpoints

---

## Common Element Classes

### Layout Grid
- `.row` - container for columns
- `.col-1` through `.col-12` - column widths
- `.gtr-50` - gutter size (space between columns)

### Sections  
- `.wrapper` - section wrapper (white)
- `.wrapper.style2` - teal background section
- `.wrapper.style1` - no padding section
- `.inner` - inner content container

### Header/Nav
- `#header` - main header
- `#nav` - navigation menu
- `.site-mark` - logo

### Banner/Hero
- `#banner` - hero section
- `.hero-shapes` - decorative shapes
- `.perspective-carousel` - word carousel

### Projects
- `.project-card` - single project
- `.project-cover` - project image area
- `.project-description` - project text
- `.project-grid-container` - grid of projects

### Buttons
- `.button` - basic button
- `.button.special` - highlighted button
- `.buttons` - button container

### Footer
- `#footer` - footer section
- `.footer-left` - left side
- `.footer-right` - right side

---

## Example: Changing a Margin

**Task:** Change the margin on `.project-card` from 20px to 30px

**Method 1: Manual Search**
1. Ctrl+F → `.project-card`
2. Find `margin:` or `margin-bottom:` etc
3. Change the value
4. Search for `@media` and check each breakpoint for `.project-card` rules
5. Update each one

**Method 2: Use CSS_FINDER**
1. Open CSS_FINDER.html
2. Search: `project-card margin`
3. Instantly see ALL margin rules for `.project-card` across all breakpoints
4. Go back to main.css and update each one you need to change

---

## Tips for Editing

1. **Always check mobile** - If you change a rule, search for the same class in the mobile breakpoint (`@media screen and (max-width: 736px)`)

2. **Multiple classes** - Elements often have classes like `class="row gtr-50 col-12"`. Search for the specific one you're changing.

3. **Hover states** - If changing a button, also look for `.button:hover` rules

4. **Responsiveness** - The same element might have different padding at different screen sizes. That's intentional.

5. **Use Ctrl+G** - In VS Code, press Ctrl+G to go to a specific line number

---

## CSS_FINDER Tips

- **Search is flexible**: Type part of the word
- **Multiple terms**: `project margin bottom` will find all rules matching any of those words
- **Case insensitive**: `PROJECT-CARD` works the same as `project-card`
- **Fast navigation**: Click the selector to copy it, then paste into VS Code Ctrl+F

---

**That's it! Use CSS_FINDER.html whenever you need to find or change a CSS property. It searches the entire 4,189-line file in milliseconds.**
