# Harshika Govind — .NET Full Stack Developer & Quant Algo Developer

A responsive, accessible, dependency-free portfolio website. Built using HTML, CSS and JavaScript, with locally hosted fonts, supplied portfolio imagery and a downloadable CV. Includes project filters, mobile navigation, professional certificate verification cards, published MQL5 Expert Advisor listings, direct contact links, and the live and source-code links available in the supplied portfolio and CV.

## Preview locally

Open `index.html` in a browser or, if Python 3 is installed, run:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No npm installation or environment variables are required.

## Push to GitHub

1. Create an empty repository named `harshika-govind-portfolio` in your GitHub account. Do not initialize it with a README if you follow the commands below.
2. Extract the ZIP, then open PowerShell or Command Prompt inside the extracted folder (where `index.html` and `vercel.json` are).
3. Run:

```sh
git init
git add .
git commit -m "Create professional developer portfolio"
git branch -M main
git remote add origin https://github.com/harshi0102/harshika-govind-portfolio.git
git push -u origin main
```

If using another repository name, replace the URL above with your repository's actual URL.

## Deploy to Vercel

- Sign in to Vercel and import the GitHub repository as a new project.
- Select **Other** as the framework preset.
- Set the root directory to the folder containing `index.html`.
- No build or install command is required. Leave them blank; if asked for an output directory, use `.` (the project root).
- Deploy. The deployment URL will be assigned by Vercel.
- Later Git pushes can trigger redeployments through the Git integration.

Alternatively, from the project folder, use `npx vercel` for the initial deployment and `npx vercel --prod` for production.

## Updating content

- Edit `index.html` to update project, experience, skills and contact details.
- Replace `resume/Harshika_Govind_CV.pdf` with a newer public CV, keeping the filename unchanged.
- Edit `assets/styles.css` for theme and layouts.
- The project architecture artwork presents the tech stack, not actual interface screenshots. Portfolio project images are illustrative visuals carried over from the supplied original site.
- External destinations are taken from the supplied materials; direct live and source-code links are included where available. Agency archive links are identified separately. No mock GitHub or live URLs are used.
- The phone number and CV are intentionally public on deployment, as requested; review before publishing.

The supplied DM Sans and Playfair Display font license files are in `assets/fonts/`.
