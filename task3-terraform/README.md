# Task 3 - Infrastructure as Code with Terraform

`main.tf` uses the **Docker provider** to pull `nginx:alpine` and start a container that serves a custom page on http://localhost:8088.

## Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop), running
- [Terraform](https://developer.hashicorp.com/terraform/install): download the Windows zip, put `terraform.exe` in a folder on your PATH, then check with `terraform -version`

## Run it step by step (Command Prompt, in this folder)
```
terraform init                           # download the Docker provider
terraform validate                       # check the syntax
terraform plan                           # preview: should say 2 to add
terraform apply                          # type yes: creates the image and container
terraform state list                     # shows docker_image.nginx and docker_container.web
terraform state show docker_container.web
docker ps                                # the container is running
terraform destroy                        # type yes: removes the container
docker ps -a                             # container is gone
```
Open http://localhost:8088 after `apply`.

**One command with logs saved:** `run_all.bat`, then `run_all.bat destroy`. Every output is written to `logs\`. Commit those files as your execution logs.

**Linux or macOS:** set `docker_host = "unix:///var/run/docker.sock"` (see `terraform.tfvars.example`).

## Interview questions
1. **What is IaC?** Managing infrastructure through code files instead of manual clicks. It is repeatable, versioned and reviewable.
2. **How does Terraform work?** It reads your `.tf` files (desired state), compares them with the state file and the real world, builds a plan, and then calls provider APIs to make reality match.
3. **What is the state file?** `terraform.tfstate`, a JSON map of what Terraform created. It is how Terraform knows what to change or destroy. It can contain secrets, so never commit it. Use a remote backend for teams.
4. **Apply vs plan?** `plan` only previews changes. `apply` makes them (and shows a plan first).
5. **What are providers?** Plugins that let Terraform talk to a platform (Docker, AWS, Azure, ...). This project uses `kreuzwerker/docker`.
6. **What is resource dependency?** One resource needs another to exist first. Terraform detects it from references: `docker_container.web` uses `docker_image.nginx.image_id`, so the image is created first. `depends_on` makes it explicit.
7. **How do you handle secret variables?** Mark them `sensitive = true`, pass them with `TF_VAR_name` environment variables or a git-ignored `tfvars` file, never hard-code them, and keep state in an encrypted remote backend or a secrets manager. Note that sensitive values are still stored in plain text in the state file.
8. **Benefits of Terraform?** It is declarative, works across many clouds, previews changes with `plan`, builds dependencies automatically, keeps infrastructure in version control, and tears everything down cleanly.
