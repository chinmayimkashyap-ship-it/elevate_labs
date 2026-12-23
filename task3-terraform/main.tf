# Task 3 - Provision a local Docker container with Terraform
# Result: an nginx container serving a custom "Infra as Code" page on http://localhost:8088

terraform {
  required_version = ">= 1.5.0"

  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

# ---------- Provider: tells Terraform HOW to talk to Docker ----------
provider "docker" {
  host = var.docker_host
}

# ---------- Variables ----------
variable "docker_host" {
  description = "Where the Docker engine is. Windows (Docker Desktop) is the default; see terraform.tfvars.example for Linux/macOS."
  type        = string
  default     = "npipe:////./pipe/docker_engine"
}

variable "container_name" {
  description = "Name of the container Terraform will create"
  type        = string
  default     = "terraform-nginx"
}

variable "external_port" {
  description = "Port on your computer that maps to port 80 in the container"
  type        = number
  default     = 8088
}

variable "owner_name" {
  description = "Your name, shown on the web page"
  type        = string
  default     = "DevOps Intern"
}

# Marked sensitive so Terraform hides it in plan/apply output.
# Set it with:  set TF_VAR_demo_secret=mysecret   (Windows cmd)
variable "demo_secret" {
  description = "Example secret passed to the container as an environment variable"
  type        = string
  default     = "change-me"
  sensitive   = true
}

# ---------- Resource 1: the image ----------
resource "docker_image" "nginx" {
  name         = "nginx:alpine"
  keep_locally = true # don't delete the image when you run terraform destroy
}

# ---------- Resource 2: the container ----------
# It refers to docker_image.nginx.image_id, so Terraform knows the image
# must exist first. That reference is the "resource dependency".
resource "docker_container" "web" {
  name  = var.container_name
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = var.external_port
  }

  env = [
    "OWNER=${var.owner_name}",
    "DEMO_SECRET=${var.demo_secret}",
  ]

  # Put our own page inside the container
  upload {
    file    = "/usr/share/nginx/html/index.html"
    content = <<-HTML
      <!doctype html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Built by Terraform</title>
        <style>
          body { margin:0; min-height:100vh; display:grid; place-items:center; background:#12091f; color:#efe6ff;
                 font-family: system-ui, Segoe UI, sans-serif; }
          .box { text-align:center; padding:32px; border:1px solid #3b2a5e; border-radius:14px; background:#1c1230; max-width:520px; }
          h1 { margin:0 0 8px; color:#b794ff; }
          code { background:#2a1b47; padding:2px 8px; border-radius:6px; }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>I was created by Terraform</h1>
          <p>No clicking. No <code>docker run</code>. Just <code>main.tf</code>.</p>
          <p>Owner: <b>${var.owner_name}</b></p>
          <p>Run <code>terraform destroy</code> and I vanish.</p>
        </div>
      </body>
      </html>
    HTML
  }
}

# ---------- Outputs: printed after apply ----------
output "website_url" {
  description = "Open this in your browser"
  value       = "http://localhost:${var.external_port}"
}

output "container_id" {
  description = "Docker's ID for the container"
  value       = docker_container.web.id
}
