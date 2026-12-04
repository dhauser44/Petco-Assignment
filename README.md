# Petco | Digital Content Producer

## Technical Assessment — Starter Project

Thank you for taking the time to complete this assessment. The exercises reflect common digital content production work for an e-commerce website. We are interested in your development approach, technical reasoning, attention to detail and ability to create maintainable, accessible content.

**Time limit:** 2 hours total.  
**Start here:** Read this README in full before beginning. It contains the complete assessment requirements, setup instructions and submission guidelines.

## 1. Getting started

### Prerequisites

- Node.js 22 (or a compatible version)
- npm
- Your preferred code editor and web browser

### Setup

1. Download and extract the provided ZIP file.
2. Open the `digital-content-producer-assessment` folder in your code editor.
3. Open a terminal in the root directory (the folder containing `package.json`).
4. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

5. Open the local URL printed in your terminal. The landing page contains links to each exercise and the original and corrected debugging examples.

The starter project is configured with Vite, React and TypeScript for your convenience. You may use your preferred development environment instead, provided you include clear instructions for running or viewing your work. No access to Petco systems, accounts or credentials is required.

### Available commands

| Command           | Purpose                                              |
| ----------------- | ---------------------------------------------------- |
| `npm install`     | Install project dependencies.                        |
| `npm run dev`     | Start the local development server.                  |
| `npm run build`   | Run TypeScript checks and create a production build. |
| `npm run preview` | Preview the production build after building.         |

## 2. Project structure

```text
digital-content-producer-assessment/
├── 01-html-css/
│   ├── index.html
│   └── styles.css
├── 02-react-typescript/
│   ├── index.html
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── styles.css
│       └── tiles.json
├── 03-debugging-qa/
│   ├── debugging.html
│   ├── corrected.html
│   └── qa-notes.md
├── public/
│   └── assets/
│       ├── hero.jpg
│       ├── hero-mobile.jpg
│       ├── dog-food.jpg
│       ├── dog-treats.jpg
│       ├── dog-toys.jpg
│       └── dog-beds.jpg
├── references/
│   ├── desktop.webp
│   └── mobile.webp
├── README.md
├── SUBMISSION.md
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.js
└── .gitignore
```

| Folder or file         | Purpose                                                                        |
| ---------------------- | ------------------------------------------------------------------------------ |
| `01-html-css/`         | Working directory for Exercise 1.                                              |
| `02-react-typescript/` | Working directory for Exercise 2.                                              |
| `03-debugging-qa/`     | Working directory for Exercise 3.                                              |
| `public/assets/`       | Shared photographic assets for the exercises.                                  |
| `references/`          | Final desktop and mobile design references.                                    |
| `README.md`            | Complete assessment instructions, project handoff and setup guide (this file). |
| `SUBMISSION.md`        | Template for documenting your completed assessment.                            |
| Root `index.html`      | Landing page with links to the exercises.                                      |
| Configuration files    | Preconfigured development environment and dependencies.                        |

## 3. Exercises

The following timing is suggested. You may distribute your time across exercises as you see fit, within the two-hour total limit.

### Exercise 1 — Responsive HTML & CSS

**Suggested time:** 50 minutes  
**Working directory:** `01-html-css/`  
**Local route:** `/01-html-css/`

Use `index.html` and `styles.css` to recreate the promotional hero and category tile grid shown in the Figma file and/or the desktop and mobile references. Use plain HTML and CSS and the supplied photographic assets.

**Implementation requirements**

- Match the supplied desktop and mobile reference proportions, hierarchy, typography and spacing as closely as possible.
- Display four category tiles per row on desktop and two per row on mobile. Choose sensible breakpoints and handle intermediate viewport widths.
- Use semantic HTML, accessible links and scoped CSS suitable for use within a larger e-commerce page.
- Keep tile alignment consistent when text lengths vary.
- Use the supplied images, preserve their aspect ratios and avoid horizontal overflow.
- Use Arial or a system sans-serif and approximate the reference colors and spacing.

Complete your work in this directory; additional files may be created as needed.

### Exercise 2 — Reusable React & TypeScript Component

**Suggested time:** 45 minutes  
**Working directory:** `02-react-typescript/`  
**Local route:** `/02-react-typescript/`

Convert the category tile section from Exercise 1 into reusable React component using TypeScript. A minimal React entry point, stylesheet and sample content data are provided in `src/`.

Use `src/tiles.json` as the sample content source. It contains four tiles.

**Implementation requirements**

- Create a reusable `CategoryTile` component with typed props.
- Render tiles dynamically from the supplied content data.
- Support an optional description and varying numbers of tiles without modifying component code.
- Preserve responsive behavior, accessible navigation and consistent alignment.
- Briefly document how another developer would use the component and how it could be integrated into a CMS.

You may create additional component, type and style files as needed.

Document component usage and possible CMS integration in `SUBMISSION.md`. Storybook or additional CMS modeling is optional if time permits; neither Storybook nor Sanity access is required.

### Exercise 3 — Troubleshooting & Quality Assurance

**Suggested time:** 25 minutes  
**Working directory:** `03-debugging-qa/`

| File             | Purpose                                                                               |
| ---------------- | ------------------------------------------------------------------------------------- |
| `debugging.html` | Original code containing intentional issues. Keep this file unchanged for comparison. |
| `corrected.html` | Add your corrected implementation here.                                               |
| `qa-notes.md`    | Document identified issues, changes, assumptions and your pre-publish QA plan.        |

Review the original snippet. Assume the module is embedded within a larger e-commerce page.

**Implementation requirements**

- Identify potential issues related to functionality, accessibility, responsive behavior, performance and maintainability.
- Submit a corrected version in `corrected.html`.
- Briefly explain the changes you made and any assumptions about the surrounding page or content in `qa-notes.md`.
- Describe the checks you would perform before publishing the module to a live e-commerce website, including how you would verify that the changes do not adversely affect existing content.

The original and corrected examples are accessible at `/03-debugging-qa/debugging.html` and `/03-debugging-qa/corrected.html` respectively.

## 4. Design references and image assets

**Figma:** [Digital Content Producer | Technical Assessment](https://www.figma.com/design/frNpyuF5FUeQHMV0HtNIju)

Use Figma to inspect the design where available. The finalized photographic designs included in `references/` are the source of truth for visual appearance and layout. If Figma is unavailable or differs from the supplied screenshots, follow the screenshots and contact the hiring team if clarification is needed.

The provided references are:

- `desktop.webp` — desktop promotional hero and four-column category layout.
- `mobile.webp` — stacked mobile promotional hero and two-column category layout.

Use your judgment when adapting the content to intermediate viewport sizes. Use Arial or a system sans-serif and approximate the supplied reference colors and spacing.

All photographic assets are located in `public/assets/`. Vite serves files in the public directory at the root URL. Reference them using the `/assets/` prefix, for example:

```text
/assets/hero.jpg
/assets/hero-mobile.jpg
/assets/dog-food.jpg
/assets/dog-treats.jpg
/assets/dog-toys.jpg
/assets/dog-beds.jpg
```

The supplied `tiles.json` already uses this path convention. The debugging example also uses the shared asset path.

Please use the supplied imagery rather than sourcing replacements. The campaign is fictional, and link destinations are sample content; a live Petco integration is not expected.

## 5. Development guidelines

Throughout the assessment, prioritize:

- Design accuracy, spacing and consistent alignment.
- Responsive behavior across viewport sizes.
- Semantic markup and accessible navigation.
- Clean, scoped and maintainable code.
- Reusable component development.
- Thoughtful troubleshooting and QA.

You may use reference documentation, browser developer tools and your preferred editor. Avoid unnecessary dependencies. Disclose any external resources or AI-assisted tools used and be prepared to explain your work during the live walkthrough.

Keep each exercise in its designated directory. You may add files and organize your implementation as needed. If you change the development setup, document any additional requirements or commands.

## 6. Submission

Before submitting:

- [ ] Verify that your project can be run or viewed using your documented instructions.
- [ ] Review responsive behavior at desktop, tablet and mobile widths.
- [ ] Complete the corrected debugging example and `qa-notes.md`.
- [ ] Complete `SUBMISSION.md`, including component usage, technical decisions and assumptions.
- [ ] Document limitations, unfinished work and external resources or AI-assisted tools used.
- [ ] Include all required source files, assets and run instructions.
- [ ] Exclude `node_modules/` and generated `dist/` files.

Submit your completed project as a ZIP file or an accessible repository, following the submission instructions and deadline provided by the hiring team. If submitting a repository, ensure the hiring team has permission to access it.

## 7. Time management

While you have 48 hours to turn in the assessment, please spend no more than two hours completing the exercises. If you are unable to finish within the allotted time, submit your current progress and briefly explain what remains and how you would approach it.

We value thoughtful technical decisions and clear communication as much as the completed implementation.

## 8. Final interview and live walkthrough

Following submission, we aim to schedule a 45-minute live walkthrough within 1–2 business days. During this session, you will have the opportunity to present your work, explain your approach and technical decisions, discuss potential improvements, work through a small change request and ask questions about the role and team.

A formal presentation is not required. Please have your project available and ready to run during the interview.

Thank you for your time. We look forward to reviewing your work!
