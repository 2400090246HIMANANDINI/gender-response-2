# Gender-Responsive Support — Sample Web App (HTML/CSS/JS)

This is a small demo static website that presents a gender-responsive mechanism to combat domestic violence.
It is for demonstration and educational purposes only.

## Contents
- `index.html` — main page
- `styles.css` — styling
- `app.js` — basic client-side behavior (no backend)
- `README.md` — this file

## Notes for production
- **Do NOT** store survivor-identifying information without secure server-side encryption and clear consent.
- Implement secure authentication and role-based access control for Admin / Counsellor / Legal roles.
- Use HTTPS, proper content security policies, and safe-exit buttons for survivor privacy.
- Integrate verified local helplines and services per jurisdiction.

## How to run locally
1. Unzip the provided archive.
2. Open `index.html` in a modern browser (Chrome/Edge/Firefox).
3. For a better local dev experience, use a static web server like:
   - `npx http-server` (Node) or Python: `python -m http.server 8000` in the project directory.

This project is a starting point — you can extend it with a backend (Node/Express, Django, etc.), database, authentication, and secure messaging integrations.
