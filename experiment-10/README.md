# Experiment 10 — Static and Dynamic Website Deployment

**Aim:** Deploy a static website on Netlify and a dynamic Express website on a cloud host such as AWS Elastic Beanstalk.

**Resources:** VS Code, HTML, CSS, JavaScript, Node.js, Express and browser.

## Static deployment (Netlify)
1. Push this repository to GitHub.
2. In Netlify choose **Add new site → Import an existing project**.
3. Select this repository and set the publish directory to `experiment-10/public`.
4. Deploy and copy the generated site URL.

## Dynamic deployment (AWS Elastic Beanstalk)
1. Create a Node.js Elastic Beanstalk environment.
2. Deploy the contents of `experiment-10` (excluding node_modules).
3. Set the environment platform to Node.js and use the start command `npm start`.
4. Open the environment URL and test `/api/health`, `/api/register` and `/api/students`.

The dynamic example stores registrations in memory for demonstration; data resets when the server restarts. No live deployment URL is claimed until deployment is completed in the hosting account.

**Result:** A static frontend and dynamic Express application are prepared for cloud deployment.