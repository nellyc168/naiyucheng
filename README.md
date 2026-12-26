# Nai-Yu Cheng — Academic Portfolio

This is the GitHub Pages–ready export of the existing academic portfolio.
The original site design, content, interactions, and research image are preserved.
The website uses plain HTML, CSS, and JavaScript, with no installation, build step, database, or server required.

## Files

| File | Purpose |
| --- | --- |
| index.html | Website content and page structure |
| styles.css | Visual design and responsive layouts |
| app.js | Mobile navigation, citation-copy buttons, and footer year |
| assets/research-workspace.png | Original illustrative research image |
| .nojekyll | Enables direct serving of the static files without Jekyll |
| README.md | Setup and maintenance guide |

## 1. Preview locally and review before publication

Unzip the archive into a folder. Open `index.html` in a web browser to inspect the website.
Optionally, to use a local web server, open a terminal in the extracted folder and run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000/ (on Windows you may need to use `py -m http.server 8000`).

A standard GitHub Pages user site is publicly accessible. Before publishing:
- Confirm your preferred researcher name, biography, education, advisors, and research descriptions.
- Replace the portrait placeholder with your own approved headshot.
- Confirm your publication details and DOI links.
- Add your CV PDF, master's thesis link, professional email, Google Scholar and LinkedIn profile links as appropriate.
- Remove anything that should remain private; keep ongoing research descriptions general unless ready to share publicly.
- The workspace picture is an illustrative generated image, not a photograph of your actual workspace.

## 2. Create a public GitHub repository

1. Sign in at https://github.com/.
2. Select **+ → New repository** (or open https://github.com/new).
3. For a typical personal GitHub Pages user site, enter the repository name `YOUR_USERNAME.github.io` using your actual lowercase GitHub username. For example, if your username is `example`, use `example.github.io`.
4. Choose **Public** (GitHub Free supports Pages in public repositories).
5. Initialize the repository with a README to create its default branch.
6. Select **Create repository**.

If you already have a repository named `YOUR_USERNAME.github.io`, do not overwrite it without reviewing its contents first. You can alternatively create a project repository and publish at `https://YOUR_USERNAME.github.io/REPOSITORY_NAME/`.

## 3. Upload the website files

1. Open the new repository.
2. Select **Add file → Upload files**.
3. Drag the **contents** of this extracted archive into the upload area, including the `assets` folder and `.nojekyll` file. Do not upload the ZIP itself or a parent folder. The root of the repository must contain `index.html` directly.
4. Verify that the paths look like this:

```text
index.html
styles.css
app.js
assets/
  research-workspace.png
.nojekyll
README.md
```

5. If `.nojekyll` does not appear because it is hidden, reveal hidden files in your file manager or create it at the repository root using **Add file → Create new file** and name it `.nojekyll`.
6. Commit the files to the default branch (normally `main`); if GitHub requires a pull request, merge it into the default branch.

## 4. Enable GitHub Pages

1. Open the repository on GitHub and select **Settings**.
2. Choose **Pages** from the left sidebar.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select **main** (or your repository's actual default branch) and **/ (root)**.
5. Select **Save**.
6. Wait for the Pages deployment to finish. Check the repository's **Actions** tab if it is not ready yet.
7. Return to **Settings → Pages** and select the published URL.

For a user site, the expected URL is:
```
https://YOUR_USERNAME.github.io/
```
For a project site:
```
https://YOUR_USERNAME.github.io/REPOSITORY_NAME/
```

## 5. Maintain your website

You can edit files directly on GitHub using the pencil icon and commit your changes to the publishing branch. GitHub Pages automatically publishes updates when deployment succeeds.

- **Bio, research projects, publications, education, contact details:** edit `index.html`.
- **Colors, fonts, spacing, and responsive layouts:** edit `styles.css`.
- **Copy-citation text:** edit the citation entries in `app.js` whenever you update citations.
- **Profile photo:** upload an approved photo to `assets/` and replace the current portrait placeholder block with an image element. Use meaningful alternative text and a relative path such as `assets/profile.jpg`.
- **CV:** upload your PDF to `assets/` and replace the CV placeholder with a relative link such as `assets/CV.pdf`.
- **New files:** keep relative paths and preserve the folder structure.

Optional: use GitHub Desktop or Git to clone and edit the repository locally. You can also use AI tools to help update the HTML and CSS. Review changes before committing because the repository and website are public.

## 6. Troubleshooting

- **404:** confirm the GitHub Pages repository name, check that `index.html` is in the selected publishing directory, and verify the branch and workflow status.
- **Missing styles or images:** make sure `styles.css`, `app.js`, and `assets/research-workspace.png` are present with exactly matching filenames. Avoid renaming the image or uploading everything inside an additional folder.
- **Updated content not appearing:** check the Actions tab for a successful deployment, then refresh the browser.
- **Pages menu unavailable:** check that you own/administer the repository and that its visibility and subscription support GitHub Pages.
- **Custom domain (optional):** you can add a domain you own under Settings → Pages and configure DNS as GitHub directs.

Official documentation:
- Creating a Pages site: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- Uploading files: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
- Configuring the publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Custom domain: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

The original ChatGPT-hosted site is independent of this exported copy. Publishing this copy on GitHub does not automatically update or change that site.
