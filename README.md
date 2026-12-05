# Abdul Kholik — AK OS V8 Personal Developer Workspace

An interactive, recruiter-friendly portfolio presented inside a laptop-style desktop environment. The original portfolio sections, project screenshots, field photos, and CV are retained.

## Open the portfolio

1. Extract the ZIP.
2. Open `index.html` in a modern browser, or upload the complete folder contents to the website root.
3. Keep the `assets` folder beside `index.html`; the site uses relative paths.
4. No PHP, database, npm install, build step, or external API key is required.

## Desktop apps

- **Portfolio** — professional overview and profile.
- **Projects** — six selected projects with real screenshots, category filters, and case-study details.
- **Skills** — programming languages, tools, and related capabilities.
- **CV** — preview and download the included PDF.
- **Contact** — email and LinkedIn.
- **Terminal** — simulated portfolio command interface (`help`, `whoami`, `skills`, `projects`, `career`, `contact`, `cv`, `open [app]`, `clear`). It is not an operating-system shell.
- **Code Editor** — illustrative JavaScript, PHP, Python, Java, SQL, and HTML/CSS examples with basic syntax highlighting. These are learning examples, not source code from private company systems.
- **File Explorer** — browses the CV, profile image, included project screenshots, field-note photos, and career links. The Certificates folder is intentionally empty because no public certificate files were supplied.
- **Portfolio Assistant** — local, rule-based answers about the portfolio. It does not call an external AI service or send user messages to a server.

## Workspace features

- Global search with `Ctrl + K` (or `Cmd + K` on macOS).
- English / Indonesian switch for the desktop UI and key portfolio sections. Technical project names and some detailed project wording remain in English.
- Recruiter Mode with a concise profile, career snapshot, selected projects, and CV shortcut.
- Fullscreen workspace.
- Draggable application windows on desktop; minimize, maximize/restore, and close controls.
- Project filters: All, Web, Android, Desktop, Database, Automation, and Engineering.
- Short, skippable startup animation; respects reduced-motion preferences.
- Responsive layout for desktop and mobile, plus the existing light/dark theme control.

## Main files

- `index.html` — page structure and desktop workspace markup.
- `styles.css` — base portfolio styles.
- `studio.css` — visual refinements from the approved portfolio version.
- `desktop.css` — laptop, desktop OS, app-window, and V8 styles.
- `script.js` — existing portfolio navigation, project case-study modal, gallery, and theme behaviour.
- `desktop.js` — AK OS apps, search, terminal, editor, file explorer, assistant, recruiter mode, language switching, dragging, fullscreen, and startup behaviour.
- `assets/` — profile image, CV, project screenshots, field-note photos, and favicon.

## Notes

- Project screenshots and the PDF CV are included locally.
- No public live-demo URLs were added because no verified public project URLs were supplied.
- The terminal and assistant are intentionally local portfolio demonstrations, not connected to the user's computer or an external AI service.
