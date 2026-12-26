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
