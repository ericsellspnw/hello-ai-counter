# Hello AI Counter

A responsive counter built with HTML, CSS and vanilla JavaScript. Switch between light and dark themes, count up or down, and look for the milestone message at **10**.

I built this project to practice handling button clicks, styling a page for different screen sizes and saving preferences in the browser.

## Run locally

Download or clone the repository and open [index.html](index.html) in a browser. Keep all three website files together. No packages, build tools or server are required.

## How it works

- [index.html](index.html) defines the controls, the counter display and a status area for the milestone message.
- [style.css](style.css) uses CSS variables for the two color palettes. The counter buttons stack on narrow screens.
- [script.js](script.js) handles clicks and saves the count and theme separately using the browser’s localStorage.

The counter starts at zero and defaults to dark mode on a first visit. Missing or invalid settings fall back to those defaults. If storage is blocked, the controls still work, but changes may be lost on refresh. Storage for local files varies by browser. Values stay in the current browser profile and do not sync across devices.

## Try it out

1. Select **Reset**. Subtraction is disabled at zero.
2. Add one ten times. **Milestone reached!** appears. Subtract one and the message disappears.
3. Change the theme and refresh. When storage is available, both the theme and the count of nine return.
4. Reset again. The count returns to zero and the theme stays the same.
5. Use **Tab** to move between enabled buttons and **Enter** or **Space** to activate one. Try a narrow window to see the controls stack.
