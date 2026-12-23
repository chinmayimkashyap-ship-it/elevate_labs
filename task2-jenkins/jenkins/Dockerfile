# Jenkins with the Docker CLI added, so pipelines can run `docker build` / `docker run`
FROM jenkins/jenkins:lts-jdk17

USER root
RUN apt-get update \
 && (apt-get install -y --no-install-recommends docker-cli \
     || apt-get install -y --no-install-recommends docker.io) \
 && rm -rf /var/lib/apt/lists/* \
 && docker --version

# Running as root keeps the setup short for a local learning lab
# (it lets Jenkins use the mounted Docker socket). Don't do this in production.