## Log

### #1 - Setup vitest

- **Date:** 2026-12-28
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.6)
- **Files:** `script.js`
- **Prompt (verbatim):**

```
Please make constants and hooks files for each functionality in script.js
```

- **What it produced & what I changed:** It produced code for a constants file and a hook file for each functionality in script.js (dark mode, skills scroll, grades scroll, typing effect). The hooks for the skills and grades scrolls were almost identical, so I combined them into a single `useAutoScroll.js`. I created the JSX files that used each hook. I renamed the files to follow a format: `{functionality}.jsx` for the components, `{functionality}Constants.js` for the constants, and `use{functionality}.js` for the hooks. I updated the CSS for the changes in the hooks, such as setting `background-color: white` for the skills scroll in dark mode.