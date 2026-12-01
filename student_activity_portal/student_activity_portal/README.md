# CampusConnect — Student Activity Management Portal

A responsive student activity portal built for Lab Experiment 1: Semantic, Accessible HTML & the Browser Model (M1).

## Project files

- `index.html` — semantic page structure, event cards and accessible registration form
- `styles.css` — responsive layout, visual styling and visible keyboard focus
- `script.js` — event preselection and client-side demo form handling

## Run locally

1. Download and extract the project ZIP.
2. Open the `student_activity_portal` folder.
3. Double-click `index.html`, or open it in a browser.
4. Test the navigation links and registration form.

No framework or installation is required.

## Semantic HTML used

- `header` — site branding and navigation
- `nav` — primary navigation links
- `main` — primary page content
- `section` — events, activities and registration groups
- `article` — individual event and activity cards
- `aside` — student notices and help information
- `footer` — page footer

The page also uses a logical heading order, `time`, `fieldset`, `legend`, `label`, and a skip link.

## Accessibility features

- Form controls have programmatically associated labels.
- Required fields use native HTML validation.
- Radio buttons are grouped with `fieldset` and `legend`.
- Keyboard users can reach all links and controls.
- Focus indicators are visible.
- A skip link moves keyboard users to the main content.
- Form feedback uses `role="status"` and `aria-live="polite"`.
- Decorative emoji icons are hidden from assistive technology.
- Layout adapts to smaller screens and respects reduced-motion preferences.

## Browser metadata

The document includes a character encoding, viewport setting, descriptive page title, meta description, language attribute and theme color.

## Accessibility audit (Lighthouse / WAVE)

1. Open `index.html` in Google Chrome.
2. Open Developer Tools (`F12`).
3. Select **Lighthouse**.
4. Choose **Accessibility** (you can also select Performance and Best Practices).
5. Run the audit and review the reported issues.
6. For a second check, open the WAVE browser extension or WAVE web tool and inspect the page.
7. Record the actual results, screenshots and any fixes in your lab record.

Do not assume a perfect score: audit results can vary by browser, environment and tool version. This project is designed with common accessibility practices, but it should still be tested.

## Git repository setup

Run these commands from inside the project folder:

```bash
git init
git add index.html styles.css script.js README.md
git commit -m "Create semantic student activity portal"
git status
```

To connect to a new GitHub repository, create an empty repository on GitHub, then use its repository URL:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the URL with your own GitHub repository URL.

## Important demo limitation

The form currently demonstrates browser-side validation and confirmation only. It does not send registration data to a university server, database or email address. A real deployment would need a secure backend and privacy notice.
