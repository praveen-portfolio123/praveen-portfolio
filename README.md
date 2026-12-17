# Praveen K — Portfolio

A responsive React portfolio with a realistic photo greeting popup, animated transitions, project detail modals, and a white / red / light-blue visual theme.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Open the VS Code terminal in this folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Personalize

- Replace `public/assets/praveen.jpg` with another portrait if you want.
- Update profile text, contact details, education, training, skills, and projects in `src/main.jsx`.
- The greeting popup appears shortly after the page loads. To disable it, remove the `setTimeout` effect and the `AnimatePresence` block for `showIntro`.

## Notes

- The resume does not provide a GitHub URL, so no GitHub link is shown.
- The skills section only lists skills stated in the resume. Technologies used in academic projects are listed on their project cards.
