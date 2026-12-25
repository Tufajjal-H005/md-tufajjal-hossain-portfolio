# Md Tufajjal Hossain — professional portfolio

A self-contained static research portfolio. No framework, package manager, database, API key, paid hosting, or build step is required. The site is ready for GitHub Pages and has been inspected in desktop and approximately 390-pixel mobile layouts.

## 1. Review locally

1. Extract this ZIP into a new folder.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Use the left-hand road-map contents rail to jump to main sections and subsections. All section and subsection links are visible in the outline, and the vehicle advances continuously between the linked destinations as you scroll. On smaller screens, use the road-icon button labeled with the current section. Verify the research descriptions, public CV, conference listing, professional profile links, contact address, and availability date. The separate standalone preview HTML is provided only for easy review; it is not required for deployment.
4. Alternatively, in a terminal opened in the extracted folder, run:
   ```bash
   python -m http.server 8000
   ```
   Open http://localhost:8000 in your browser. Press Ctrl+C in the terminal to stop it.

No files have been uploaded to GitHub yet.

## 2. Publish to your free GitHub Pages address

Your GitHub account: **Tufajjal-H005**

Expected website URL, once successfully deployed:
**https://tufajjal-h005.github.io/**

### Option A: use the GitHub website (recommended)

1. Sign in to GitHub.
2. Check whether a repository named `Tufajjal-H005.github.io` already exists. If not, create a new repository with that exact name. Choose **Public** for free GitHub Pages hosting. Do not overwrite an existing website without backing it up first.
3. Extract the supplied website ZIP. Upload the **contents of the extracted folder**, not the ZIP itself or an extra enclosing folder. At the repository root, make sure you see `index.html`, `styles.css`, `script.js`, the `assets/` folder, `README.md`, and the other files. GitHub's web uploader supports dragging a folder of files. Keep `.nojekyll` at the root when possible; if it is missing, create a new blank file with that name.
4. Commit the files to the `main` branch.
5. Open repository **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then branch `main` and folder `/ (root)`. Save.
6. Wait for the Pages deployment to finish. Visit the URL displayed by GitHub Pages. Check the live site, PDF views, mobile view, and all links before printing the QR code on your business card.

Official guides:
- https://docs.github.com/en/pages/quickstart
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Option B: use Git (for a brand-new, empty repository)

Create the empty public repository on GitHub first. Open a terminal in the extracted website folder.

```bash
git init -b main
git add .
git commit -m "Add professional research portfolio"
git remote add origin https://github.com/Tufajjal-H005/Tufajjal-H005.github.io.git
git push -u origin main
```

Then enable Pages in Settings as described above. Authenticate through GitHub's approved login workflow if prompted. If your repository already has commits, clone it first and review changes instead of force-pushing.

## 3. Maintain the website

- `index.html`: biography, teaching, honors, contact information, homepage, and navigation.
- `styles.css`: layout, color palette, responsive design and animation.
- `script.js`: project detail content, publication records, project/publication filters, search, dark mode, media controls, an interactive road-map contents rail, and the automatic homepage and presentation slideshows.
- `assets/Md_Tufajjal_Hossain_CV.pdf`: public academic CV opened in a browser tab from the website.
- `cv-source/Md_Tufajjal_Hossain_CV.tex`: editable, sanitized LaTeX CV source; compile with XeLaTeX or Tectonic, then replace the PDF in assets.
- `assets/`: local portrait/event photographs, a silent nighttime traffic video and poster frame, conceptual research cover art, four open-access journal figures, a public X-SAFE conference poster and the public CV.
- `sitemap.xml` and `robots.txt`: planned GitHub Pages URL. Update these if your domain changes.

Research status and dates reflect December 2026. In May 2027, update degree status, availability, CV and contact email after confirmation. The website does not collect visitor data itself, and the email button opens a visitor's mail client.

## 4. Publication and privacy notes

- General CV retains academic and professional history but removes personal phone, personal email, institution-specific UMass Lowell teaching language and detailed reference contact information.
- For published work, reported metrics are qualified and linked to the original articles. The harsh-braking data volume refers to telemetry records, not eight million confirmed harsh-braking events.
- The X-SAFE PDF is included as the provided publicly presented 2026 poster. Confirm you remain authorized to redistribute it before deploying.
- Draft agency reports, draft slide decks, individual records and unpublished detailed agency results are excluded. AADT and data reconciliation discussions are general project descriptions.
- The dissertation overview describes the proposal methodology for direct OD-agnostic directed link-flow estimation without estimating OD demand at any stage; the hourly OD-estimation conference paper is separate. Qualitative proposal-stage observations are identified as preliminary, not final dissertation results; no exact unpublished numerical results are included. The four best-practice scans are described only by broad topic. The gallery automatically advances through the 16 provided event photographs while visible, with manual controls and reduced-motion support. The homepage alternates seven portraits and event photographs. Confirm redistribution permission before publication. Conceptual research cover art is AI-generated; the original published figures remain in project details.
- No publication has occurred. Review all content and asset redistribution before uploading a public repository.

## 5. Media attribution

- Nighttime traffic background video: Ahmet Kurt, [Time Lapse of Traffic on a Highway Interchange at Night](https://www.pexels.com/video/time-lapse-of-traffic-on-a-highway-interchange-at-night-12468156/), [Pexels license](https://www.pexels.com/license/). Compressed and used silently with a dark overlay; illustrative stock footage, not live traffic or research data.
- Portraits and 16 gallery photos: supplied by Md Tufajjal Hossain, including the 2024 ITSNJ shared Best Poster Award photograph.
- Research cover images: original AI-generated conceptual artwork (not study data).
- Research figures reproduced from the open-access articles under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
  - Hossain et al. (2026), *Applied Sciences* 16(17), 8894, Figure 7. https://doi.org/10.3390/app16178894
  - Hossain et al. (2026), *Vehicles* 8(3), 68, Figure 10. https://doi.org/10.3390/vehicles8030068
  - Hossain et al. (2025), *Information* 16(6), 423, Figure 4. https://doi.org/10.3390/info16060423
  - Jeon et al. (2026), *Symmetry* 18(8), 1394, Figure 1. https://doi.org/10.3390/sym18081394
