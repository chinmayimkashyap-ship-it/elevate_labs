# Task 6: Chai Stall on GitHub Pages

A menu board listing my internship tasks. Plain HTML, CSS and a few lines of JavaScript.

Live: https://chinmayimkashyap-ship-it.github.io/elevate_labs/task6-github-pages/

Deployed from Settings, Pages, branch `main`, folder `/ (root)`. The empty `.nojekyll` file at the repo root tells Pages to serve the files as they are.

## Interview questions

**1. What is GitHub Pages?**
A free static site hosting service that publishes HTML, CSS and JavaScript straight from a GitHub repository.

**2. Can you host dynamic apps here?**
Not server-side ones: no PHP, Python, Node servers or databases. JavaScript running in the browser works, and it can call external APIs.

**3. What are the limits of GitHub Pages?**
Published site up to 1 GB, recommended source repo up to 1 GB, soft bandwidth limit of 100 GB per month, soft limit of 10 builds per hour (not applied to custom GitHub Actions workflows), and a 10-minute deployment timeout. It is not meant for running an online business or handling sensitive data such as passwords.

**4. How do you update the website?**
Edit the files, commit and push to the publishing branch. GitHub redeploys automatically.

**5. What happens when you delete the repo?**
The published site is taken down. If a custom domain pointed to it, remove the DNS records too, so nobody else can claim it.

**6. What is the default file that loads?**
`index.html`. GitHub Pages also accepts `index.md` or `README.md` as the entry file.

**7. Can you use a custom domain?**
Yes. Add it under Settings → Pages, set the DNS records (CNAME for a subdomain, A/AAAA for an apex domain) and enable HTTPS.
