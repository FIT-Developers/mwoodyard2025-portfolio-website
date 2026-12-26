<!-- Header (Title/Subtitle) -->
<div align="center">
  <h1>mwoodyard2025-portfolio-website</h1>
</div>

<!-- Live Site Link -->
<!-- TODO: After deployment, change "Coming soon" to [domain.com](https://domain.com) -->
<p align="center">
  <strong>Live Site:</strong> Coming soon
</p>

<!-- Description -->
## Description
My personal full-stack portfolio website, built from scratch with vanilla HTML, CSS, JavaScript, and a Node.js/Express backend.
  
Instead of using a heavy framework or hardcoding new projects into HTML every time I finish something, I wanted a fast site with my own lightweight admin dashboard. That way I can log in and add or remove projects right from the browser.

<!-- Why -->
## Why I Built It This Way
- **Frontend:** Vanilla HTML, CSS, and JavaScript. I have been writing these for years and wanted full control over the layout, animations, and responsive design.
- **Backend:** Node.js and Express API serving the frontend, managing project data (`data/projects.json`), handling authentication, and sending contact form messages through a Discord webhook.
- **Design:** Dark, minimalist sci-fi wireframe aesthetic (mostly clean glass and gold accents with subtle cyberpunk details).
- **Workflow:** Built phase by phase on feature branches (`feature/boilerplate`, `feature/server`, etc.) with Pull Requests and Conventional Commits.

<!-- Project Structure -->
## Project Structure
I mapped out the folder structure in draw.io before writing code so the frontend, backend, config, and secrets stay separated.

- `data/` holds local JSON storage for portfolio projects (`projects.json`).
- `server/` holds the Express server, API routes (`projects`, `auth`, `contact`), and auth middleware.
- `public/` holds the static frontend files (`index.html`, `admin.html`, `css/`, `js/`, `assets/`).

<img src="Portfolio Project Structure.drawio.svg" alt="Portfolio Project Structure">

<!-- Portfolio Screenshots -->
<!-- TODO: Add screenshots -->
## Screenshots
Screenshots will be added once the main layout and admin dashboard are built.

![Home Page](public/assets/images/home.png)
![Projects Page](public/assets/images/projects.png)
![Admin Dashboard](public/assets/images/admin.png)

<!-- License -->
## License
Distributed under the MIT License. See `LICENSE` for more information.

<!-- Status -->
## Status
Currently in active development.
