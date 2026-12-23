# Task 2 - Jenkins CI/CD pipeline

**Pipeline Pulse** is a small Node.js app. Jenkins tests it, builds a Docker image, deploys the container and checks its health. The page shows the Jenkins **build number** and **commit**, so you can see each deployment.

```
Checkout -> Test -> Build -> Deploy -> Verify
```

| Stage | What happens |
|---|---|
| Checkout | Pulls the repo, reads the short commit ID |
| Test | `docker build --target test` runs `npm test` inside Node 20. Failure stops the pipeline |
| Build | Builds the runtime image tagged with the build number and `latest` |
| Deploy | Replaces the old container with the new one on port **3001** |
| Verify | Asks the container's `/health` endpoint, retrying up to 10 times |

A `pollSCM` trigger checks GitHub every 2 minutes and starts a build when there is a new commit.

## Run it
1. Install Docker Desktop and start it.
2. From this folder: `docker compose up -d --build`
3. Get the unlock password: `docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword`
4. Open http://localhost:8080, paste the password, choose **Install suggested plugins**, and create an admin user.
5. **New Item**, name `pipeline-pulse`, type **Pipeline**, then OK.
6. Under **Pipeline**, set Definition to **Pipeline script from SCM**, SCM to **Git**, and Repository URL to `https://github.com/chinmayimkashyap-ship-it/elevate_labs.git`. Set Branch to `*/main` and **Script Path** to `task2-jenkins/Jenkinsfile`, then Save.
7. Click **Build Now**. Then open http://localhost:3001 and you will see `build #1`.
8. Edit something small, then commit and push. Within 2 minutes Jenkins starts build #2 by itself. Refresh port 3001 to see `build #2`.

Clean up: `docker rm -f pipeline-pulse` and `docker compose down`.

## Interview questions
1. **What is Jenkins and how is it used in CI/CD?** An open-source automation server. It watches a repo, then builds, tests and deploys the code automatically through pipelines.
2. **What is a Jenkinsfile?** A text file in the repo that defines the pipeline as code, so it is versioned and reviewed like any other code.
3. **How do you create and configure a pipeline?** Create a Pipeline job, point it at the repo and the Jenkinsfile path, and set a trigger (webhook or SCM polling). See the steps above.
4. **Common stages?** Checkout, Build, Test, Package or Docker build, Deploy, Verify or smoke test, Notify.
5. **Declarative vs scripted?** Declarative uses a fixed `pipeline { stages { ... } }` structure. It is simpler and validated up front. Scripted is free-form Groovy inside `node { ... }`. It is more flexible but harder to read and maintain. This project uses declarative.

## Notes
- Jenkins runs as root and uses the host's Docker socket. This is fine for a local lab but not for production.
- A GitHub webhook (instant trigger) needs a public URL. Polling avoids that on a laptop.
