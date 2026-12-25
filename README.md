# Abhishek Hulage: portfolio

Personal site at https://rohan-hulage.github.io, built with React, TypeScript and Vite. The page is rendered to HTML at build time and deployed with GitHub Actions.

## Update the content

All text lives in `src/content`. You don't need to touch the components.

| File | What it controls |
| --- | --- |
| `profile.ts` | Headline, intro, email, LinkedIn, GitHub, resume link |
| `scenarios.ts` | The example automations in the workflow panel |
| `experience.ts` | Jobs and education |
| `projects.ts` | Projects, their links and screenshots |
| `skills.ts` | Skills |

To update the resume, replace `public/Abhishek_Hulage_Resume.pdf` and keep the file name.

## Run it locally

```sh
npm install
npm run dev      # development server
npm run lint     # lint
npm run build    # type check, build and prerender into dist
npm run preview  # serve the built site
```

## Project structure

```
.github/workflows/deploy.yml   build and deploy on every push to main
public/                        resume, favicon, link preview image
scripts/prerender.mjs          writes the rendered page into dist/index.html
src/
  content/                     all site text, typed
  sections/                    one component per page section
  components/                  shared pieces (header, workflow panel, icons, tags)
  assets/                      avatar and project screenshots
  styles/                      color tokens for both themes, and base styles
```

## Deployment

Pushing to `main` builds and publishes the site. This needs one repository setting: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
