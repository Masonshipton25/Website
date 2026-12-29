## Log

### #1 - Constants and Hooks

- **Date:** 2026-12-28
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.6)
- **Files:** `script.js`
- **Prompt (verbatim):**

```
Please make constants and hooks files for each functionality in script.js
```

- **What it produced & what I changed:** It produced code for a constants file and a hook file for each functionality in script.js (dark mode, skills scroll, grades scroll, typing effect). The hooks for the skills and grades scrolls were almost identical, so I combined them into a single `useAutoScroll.js`. I created the JSX files that used each hook. I renamed the files to follow a format: `{functionality}.jsx` for the components, `{functionality}Constants.js` for the constants, and `use{functionality}.js` for the hooks. I updated the CSS for the changes in the hooks, such as setting `background-color: white` for the skills scroll in dark mode.

## Log

### #2 - Mobile-First CSS

- **Date:** 2026-12-28
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.6)
- **Files:** `css\styles.css`
- **Prompt (verbatim):**

```
Please change this CSS to use relative units (rem, em, vw), custom variables (root), and a mobile-first approach (designed for mobile with min-width media-queries for larger screens).
```

- **What it produced & what I changed:** It produced an updated `styles.css` with all hardcoded units (px) replaced with relative ones. The main CSS was now for mobile layout and media queries were min-width intended for larger screen. I changed some of the custom variables so that on mobile, skill images are smaller and the space between the text and side borders is larger.