# The Football Salad

A responsive React website for **The Football Salad — Season 01**. It introduces the football challenge, explains how players can join, and directs applicants to the official registration form.

## Run locally

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Build and preview

Create a production build, then preview it locally:

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Website sections

- Show overview and three challenge rounds
- How to apply and player eligibility (16+; guardian consent for ages 16–17)
- Host introduction and frequently asked questions
- Registration call to action

The registration button opens the project’s Google Form in a new tab. Entries are collected by that form, not stored by this website.

## Project structure

```text
src/
  App.jsx       Page content and interactions
  main.jsx      React entry point
  styles.css    Responsive styles
public/images/  Logo and project images
index.html      Vite HTML entry point
```

To change the registration destination, update the Google Forms link in `src/App.jsx`.
