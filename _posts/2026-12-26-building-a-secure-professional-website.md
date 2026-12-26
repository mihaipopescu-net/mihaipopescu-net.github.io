---
layout: post
title: "Building a Secure Professional Website from Scratch"
date: 2026-12-26
author: "Mihai Popescu"
description: "Building and securing a professional portfolio using GitHub Pages, Cloudflare, Jekyll, HTTPS, and DNSSEC."
categories:
  - Infrastructure
  - Networking
  - Cybersecurity
tags:
  - GitHub Pages
  - Cloudflare
  - DNS
  - DNSSEC
  - HTTPS
  - Jekyll
  - Git
---

## Introduction

I wanted to build something more than a digital résumé — a platform to showcase my technical work, experiment with new technologies, and share what I learn along the way.

Rather than relying on a conventional website builder, I decided to develop and deploy my own website from scratch. My objective was to build something lightweight, secure, cost-effective, and easy to maintain, with room for future expansion.

Using HTML, CSS, JavaScript, GitHub Pages, Cloudflare, and Jekyll, I built a professional portfolio that also serves as a foundation for future self-hosted applications and live technical demonstrations.

This article explores the architecture, technical decisions, implementation process, and challenges encountered along the way.

## Design Objectives

Before beginning development, I established five design objectives to guide my architectural and technical decisions:

- **Security:** Protect domain ownership, encrypt web traffic, and minimize the attack surface.
- **Cost efficiency:** Leverage free hosting and open-source technologies while minimizing recurring expenses.
- **Performance:** Maintain a lightweight, responsive website without unnecessary frameworks or dependencies.
- **Maintainability:** Use version control, modular code, and automated deployments to simplify future updates.
- **Extensibility:** Establish a foundation for self-hosted applications, interactive dashboards, APIs, and technical demonstrations.

These objectives led me toward a static hosting architecture that minimizes infrastructure complexity without limiting future expansion.

## Infrastructure Architecture

I chose a static hosting architecture that separates website development, version control, hosting, and DNS management. This eliminates the need to maintain a dedicated web server while reducing infrastructure costs and the attack surface.

The architecture consists of four primary components:

- **Visual Studio Code:** Local development environment for writing and maintaining the website.
- **Git and GitHub:** Version control and centralized source code management.
- **GitHub Pages and Jekyll:** Automated website generation, deployment, and HTTPS hosting.
- **Cloudflare:** Authoritative DNS management and DNSSEC.

Changes made locally are committed and pushed to GitHub, triggering an automated build and deployment process. Cloudflare resolves the custom domain to GitHub Pages, allowing visitors to access the website directly over HTTPS.

By separating these responsibilities, I can maintain and expand individual components without redesigning the entire infrastructure.

### Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and semantic markup |
| CSS3 | Styling and responsive design |
| JavaScript | Animations and interactive functionality |
| Markdown | Technical documentation and article authoring |
| Jekyll | Static site generation |
| Liquid | Dynamic templates and content generation at build time |
| Rouge | Code syntax highlighting |
| Git | Distributed version control |
| GitHub | Source code repository |
| GitHub Pages | Static website hosting and deployment |
| Cloudflare | Authoritative DNS management |
| DNSSEC | DNS authenticity and integrity |
| HTTPS/TLS | Encryption and authentication of web connections |

## Local Development

I developed the website locally using Visual Studio Code, with PowerShell serving as my command-line interface for file management, version control, and infrastructure verification.

Rather than introducing a frontend framework, I chose to use HTML, CSS, and vanilla JavaScript. This keeps the website lightweight, minimizes external dependencies, and gives me direct control over its functionality and appearance.

### Repository Structure

I organized the repository to separate content, presentation, functionality, and static assets.

```text
mihaipopescu-net.github.io/
├── _layouts/
├── _posts/
├── assets/
│   └── images/
│       └── journal/
├── blog/
├── css/
├── js/
├── _config.yml
├── CNAME
└── index.html
```


### Frontend Design

The website uses a dark color palette, responsive layouts, and an animated network visualization that reflects my professional interests in networking and cybersecurity.

CSS handles styling and responsive behavior, while JavaScript provides interactive functionality. Keeping these responsibilities separate improves readability, maintainability, and troubleshooting.

The design also accommodates different screen sizes and respects reduced-motion preferences for users who prefer fewer animations.

## Version Control

I use Git for version control and GitHub as the centralized repository for the website. Every significant change is committed with a descriptive message, creating a documented history of the website's development.

Rather than committing large batches of unrelated changes, I make incremental commits as individual features are developed and verified. This makes troubleshooting easier and allows me to identify or reverse changes if necessary.

### Development Workflow

My standard workflow consists of reviewing changes, staging modified files, creating a commit, and pushing the changes to GitHub.

```powershell
# Review modified and untracked files.
git status

# Review unstaged changes.
git diff

# Stage the modified files.
git add .

# Review staged changes.
git diff --staged

# Commit changes with a descriptive message.
git commit -m "Update technical journal content"

# Push changes to the remote repository.
git push origin main
```

Pushing changes to the main branch triggers the automated GitHub Pages deployment process.

![Git development workflow](/assets/images/journal/secure-professional-website/git-development-workflow.png)

### Change Management and Recovery

Git provides several benefits beyond source code management:

- **Traceability:** Maintains a chronological record of modifications.
- **Accountability:** Associates changes with their authors and commit messages.
- **Recoverability:** Allows unwanted changes to be reversed.
- **Consistency:** Maintains a centralized source of truth for the website.
- **Automation:** Integrates version control with the deployment process.

For example, I can review the commit history using:

```powershell
git log --oneline
```

If a deployed change introduces an issue, I can reverse the corresponding commit without rewriting the repository's history:

```powershell
git revert <commit-hash>
git push origin main
```

This approach applies fundamental infrastructure change management principles to a relatively small project, establishing practices that can scale to more complex environments.

## Deployment: GitHub Pages

I chose GitHub Pages as my hosting platform because it integrates directly with GitHub, provides free static website hosting, supports custom domains, and eliminates the need to maintain a dedicated web server.

### Deployment Configuration

I configured GitHub Pages with the following settings:

| Setting | Configuration |
|---|---|
| Deployment source | Deploy from a branch |
| Branch | main |
| Source directory | / (root) |
| Static site generator | Jekyll |
| Custom domain | mihaipopescu.net |
| HTTPS enforcement | Enabled |


![GitHub Pages deployment configuration](/assets/images/journal/secure-professional-website/github-pages-settings.webp)

*GitHub Pages configuration showing branch-based deployment, successful DNS verification, and HTTPS enforcement.*

### Automated Deployment

Whenever I push changes to the main branch, GitHub automatically initiates a build and deployment workflow.

During the build process, Jekyll processes Markdown files, Liquid templates, and configuration settings to generate static HTML pages. GitHub Pages then publishes the resulting website.

I monitor the deployment through GitHub Actions and verify the changes on the production website once the workflow completes.

This establishes a basic continuous deployment pipeline without requiring a dedicated build server or custom deployment scripts.


![GitHub Actions deployment history](/assets/images/journal/secure-professional-website/github-pages-actions.webp)

*GitHub Actions workflow history showing successful automated builds and deployments from the main branch.*

At the time of documentation, the repository had recorded 19 deployment workflow runs, with recent successful deployments completing in approximately 40–50 seconds. This demonstrates how quickly incremental changes can be published without manual server administration.


### Architectural Trade-offs

Although GitHub Pages simplifies hosting, it introduces certain limitations.

| Advantages | Limitations |
|---|---|
| Free static hosting | No server-side application execution |
| Automated deployments | Limited hosting configuration |
| Managed TLS certificates | No native database hosting |
| Reduced infrastructure maintenance | Platform dependency |
| Smaller server-side attack surface | Limited control over server-level security settings |

For a professional portfolio and technical journal, these limitations are acceptable. Future applications requiring backend processing, databases, or API integrations can be hosted separately while retaining GitHub Pages as the primary website hosting platform.
