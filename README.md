# Abdullah Usman · Engineering portfolio

A static, recruiter-facing portfolio with professional experience, a browsable project library, technical case studies and a research section. The build emits HTML, CSS, JavaScript and local images. It requires no service credentials or npm dependencies.

The homepage portrait comes from the owner's [GitHub profile](https://github.com/AbdullahUsman0). Instrument Serif is self-hosted under the [SIL Open Font License](static/instrument-serif-license.txt).

## Run locally

Use Node.js 22 or later. From this directory run:

```sh
npm run dev
```

Open `http://127.0.0.1:4173/`. Run `npm run build` after a source edit and reload the browser while the server is running. Use `npm run preview` to serve an existing build. `PORTFOLIO_PORT` optionally changes the local port.

```sh
npm run build
npm run lint
npm run typecheck
npm test
```

`lint` checks JavaScript syntax, `typecheck` validates the content records at runtime, and `test` checks generated routes, local links, image attributes, metadata, contact links and CV behavior. See `TESTING_REPORT.md` for the browser and HTTP checks performed for this delivery.

## Update content

| Change | File and workflow |
| --- | --- |
| Contact, availability, academic status, location | Edit `profile` in `content/profile.mjs`. Update the education timeline there when the exchange ends. |
| Employment | Add a unique `id`, organization, role, status, location, summary, responsibilities and technology labels to `experience` in `content/profile.mjs`. Optional fields include dates, `featuredPriority`, `outcomes`, `evidence`, `images`, `repository` and `demo`. The homepage and detailed experience view share these entries. |
| Project or case study | Add an entry in `content/projects.mjs`. Give it a unique slug, categories, a status and a description. Use the existing full case study shape for a featured entry and assign a unique `featuredPriority`. Optional fields include dates, responsibilities, outcomes, repository, demo, evidence and images. |
| Project evidence image | Add a cleared, optimized image to `static/` and reference it in the project with an accessible description and intrinsic dimensions. For a responsive variant, use a 640-pixel-wide source in the `small` field. |
| Research | Copy the structure in `content/research.mjs`. Use the appropriate status and add methodology, experiments, results and citations as evidence becomes available. Empty results and citation fields stay hidden. |
| CV | Put a finalized PDF in `cv/` using the filename listed under `cvVariants` in `content/profile.mjs`. A fresh build publishes only recognized files present in that directory. No PDF means no download link. |

Run the build and checks after edits. Keep employment evidence, internal audit notes and private project files outside `static/`, `cv/` and `dist/`.

## Deployment

The GitHub Pages target is [abdullahusman0.github.io](https://abdullahusman0.github.io/). The workflow builds and tests the static output before deployment.

1. Review the publication decisions and confirm the site is approved for release.
2. Update `profile.siteUrl` if the public hostname will change. This controls canonical URLs, social URLs, sitemap and robots references. Build from the site root on a dedicated hostname, including the root user-site hostname on GitHub Pages.
3. Publish only `dist/` to static hosting. Existing seven `/projects/*.html` paths are kept as aliases with canonical URLs to the new case study pages. Configure the host to serve directory `index.html` files and `404.html` for missing requests.
4. For the existing Sites project, the manifest retains the project identity and `dist` directory. Use the owner’s normal Sites workflow after approval. For GitHub Pages, configure GitHub Actions as the source and manually run the included workflow when ready. For Netlify, the provided build command and output directory are already configured.
5. Verify the public homepage, case-study aliases, canonical domain, sitemap, social image and contact links after the approved deployment.

Review files in this delivery are for the owner. The publishable site is the generated `dist/` directory.
