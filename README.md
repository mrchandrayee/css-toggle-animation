# CSS Toggle Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-toggle-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the uploaded 13.13-second screen recording (720 × 1280, 30 fps).

## UI shown in the video

- Black top header with a rounded yellow `CSS TOGGLE ANIMATION` title pill.
- Dark navy demo area.
- Purple toggle button with a chevron arrow.
- Expandable options panel with four rows:
  - User Profile
  - Account Settings
  - Premium Features
  - System Logout
- Each option row has a subtle divider.
- Hovered row changes to a lighter slate background and slides slightly to the right.
- Chevron rotates when the options menu opens or closes.

## Readable CSS patterns visible in the recording

The lower code pane visibly includes the following rules / concepts:

```css
.fold-list li a {
  display: block;
  padding: 18px 24px;
  color: #94a3b8;
  text-decoration: none;
  border-bottom: 1px solid rgba(255,255,255,0.05);
  transition: all 0.2s;
}

.fold-list li a:hover {
  color: white;
  background: #334155;
  padding-left: 30px; /* Subtle slide effect */
}

/* Rotate arrow when open */
.is-open .arrow {
  transform: rotate(-135deg);
  margin-bottom: -4px;
}
```

The screen also shows the comment `Comment "Toggle" for code`, and the button text `CLOSE OPTIONS`.

## Project files

- `index.html` — title, toggle button, options navigation.
- `style.css` — dark theme, yellow title pill, purple toggle, animated menu and hover effect.
- `script.js` — open/close state, ARIA updates and option selection feedback.
- `README.md` — this guide.

## Run locally

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` using Live Server, or directly in a modern browser.
4. Click the purple button to open / close the options.
5. Hover or tap an option to see its hover / selection effect.

No npm packages or build tools are required.

## Source fidelity

The video exposes the rendered UI and some CSS lines, but not the entire source code. The visible labels, CSS declarations and animation behavior are preserved where readable; the rest is reconstructed into a complete, responsive implementation.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
