# Aadarsh Bhoir — Personal Developer Portfolio (`AADARSH.`)

A modern, responsive, and accessible personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **InternCircle Full Stack Web Development – Project 01**.

## Project Structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── profile-placeholder.jpg
│   ├── project-1.jpg
│   ├── project-2.jpg
│   └── project-3.jpg
├── resume/
│   └── README.txt
├── robots.txt
├── sitemap.xml
├── vercel.json
└── README.md
```

## Customization Checklist

Before publishing, replace the editable placeholders in `index.html`, `robots.txt`, and `sitemap.xml`:

1. **Resume PDF:** Place your PDF inside `resume/` and update `#download-resume-btn` in `index.html` (`href="resume/your-file.pdf" download`).
2. **Contact & Social Links:** Replace `your.email@example.com`, `linkedin.com/in/your-profile`, and `github.com/your-username`.
3. **Projects:** Replace project thumbnails (`images/project-*.jpg`), descriptions, and Live Demo / GitHub Repository URLs.
4. **SEO Domain:** Replace `https://your-domain.example/` in `index.html` (canonical & Open Graph tags), `robots.txt`, and `sitemap.xml`.
5. **Contact Form:** This is a static frontend UI. Connect a trusted form backend (e.g., Formspree or Web3Forms) if you want form submissions delivered to your inbox.

## Running Locally with VS Code Live Server

1. Open the `portfolio/` folder in **Visual Studio Code**.
2. Install the **Live Server** extension by Ritwick Dey.
3. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).

## Uploading to GitHub

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: Personal developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying to GitHub Pages

1. Go to your repository on GitHub → **Settings** → **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/` within 1–2 minutes.

## Optional: Deploying to Vercel

1. Push your `portfolio/` repository to GitHub.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New... → Project**.
3. Import your GitHub repository, keep the framework preset as **Other** (no build command needed), and click **Deploy**.
4. The included `vercel.json` automatically applies recommended HTTP security headers (`CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options`).
