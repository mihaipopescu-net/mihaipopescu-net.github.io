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


![GitHub Pages deployment configuration](/assets/images/journal/secure-professional-website/github-pages-settings.png)

*GitHub Pages configuration showing branch-based deployment, successful DNS verification, and HTTPS enforcement.*

### Automated Deployment

Whenever I push changes to the main branch, GitHub automatically initiates a build and deployment workflow.

During the build process, Jekyll processes Markdown files, Liquid templates, and configuration settings to generate static HTML pages. GitHub Pages then publishes the resulting website.

I monitor the deployment through GitHub Actions and verify the changes on the production website once the workflow completes.

This establishes a basic continuous deployment pipeline without requiring a dedicated build server or custom deployment scripts.


![GitHub Actions deployment history](/assets/images/journal/secure-professional-website/github-pages-actions.png)

*GitHub Actions workflow history showing successful automated builds and deployments from the main branch.*

At the time of documentation, the repository had recorded 19 deployment workflow runs, with recent successful deployments completing in approximately 40–50 seconds. This demonstrates how quickly incremental changes can be published without manual server administration.



## DNS Configuration: Cloudflare

I chose Cloudflare to manage the authoritative DNS infrastructure for my custom domain. Cloudflare provides centralized DNS management, DNSSEC support, and the flexibility to integrate additional services as the infrastructure expands.

### DNS Records

To connect my custom domain to GitHub Pages, I configured both IPv4 and IPv6 address records, along with a CNAME record for the www subdomain.

| Type | Name | Destination |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | mihaipopescu-net.github.io |

The A records map the root domain to GitHub Pages' IPv4 addresses, while the AAAA records provide IPv6 connectivity. The CNAME record associates the www subdomain with the GitHub Pages hostname.

Configuring both IPv4 and IPv6 establishes dual-stack accessibility without requiring separate hosting environments.

### DNS-Only vs. Proxied Configuration

Cloudflare offers two primary operating modes for supported DNS records:

| Feature | DNS-Only | Proxied |
|---|---|---|
| Authoritative DNS resolution | Yes | Yes |
| Cloudflare reverse proxy | No | Yes |
| Destination IP visibility | Public | Generally masked |
| Cloudflare HTTP caching | No | Available |
| Cloudflare web application firewall | No | Available |
| TLS termination at Cloudflare | No | Yes, for HTTPS traffic |

I selected DNS-only mode for the GitHub Pages records to keep the hosting architecture straightforward and allow GitHub to manage HTTPS certificate provisioning and termination directly.

This separates DNS management from web hosting and avoids introducing an unnecessary reverse proxy into the current architecture.

![DNS resolution and HTTPS traffic architecture](/assets/images/journal/secure-professional-website/architecture-dns-resolution-https.png)

*DNS resolution through Cloudflare's authoritative nameservers, with HTTPS traffic flowing directly between the visitor and GitHub Pages.*


### DNS Verification

After configuring the records, I used PowerShell to verify that the domain resolved to the intended destinations.

```powershell
# Verify IPv4 address records.
Resolve-DnsName mihaipopescu.net -Type A

# Verify IPv6 address records.
Resolve-DnsName mihaipopescu.net -Type AAAA

# Verify the www subdomain.
Resolve-DnsName www.mihaipopescu.net -Type CNAME

# Verify authoritative nameservers.
Resolve-DnsName mihaipopescu.net -Type NS
```

Verifying DNS resolution independently of the Cloudflare dashboard helps confirm that the configuration is publicly discoverable and functioning as intended.

## Domain Verification and Subdomain Takeover Prevention

Configuring DNS records establishes connectivity between a custom domain and a hosting platform, but it does not necessarily establish ownership of that domain within the hosting platform.

To strengthen the security of my website, I verified ownership of my custom domain through GitHub's domain verification process.


### Domain Ownership Verification

GitHub provides a unique verification value that must be published as a TXT record within the domain's authoritative DNS zone.

I added the required TXT record through Cloudflare and completed the verification process through GitHub.

This demonstrates control over the domain's DNS configuration and associates the verified domain with my GitHub account.

![GitHub domain ownership verification](/assets/images/journal/secure-professional-website/github-domain-verification.png)

*Successful domain ownership verification through GitHub.*

I also verified the presence of the TXT record independently using PowerShell.

```powershell
Resolve-DnsName _github-pages-challenge-mihaipopescu-net.mihaipopescu.net -Type TXT
```

![DNS TXT record verification](/assets/images/journal/secure-professional-website/dns-txt-verification.png)

*PowerShell verification of the GitHub domain ownership TXT record.*


### Subdomain Takeover Prevention

A subdomain takeover can occur when a DNS record points to an external service that is no longer configured or claimed by its legitimate owner.

If the external service allows another user to claim the abandoned resource, an attacker may be able to serve unauthorized content through the affected domain or subdomain.

GitHub's domain verification process helps mitigate this risk by restricting which accounts can associate GitHub Pages websites with the verified domain and its immediate subdomains.

![Subdomain takeover prevention](/assets/images/journal/secure-professional-website/subdomain-takeover-prevention.png)

*Comparison of a potential subdomain takeover scenario and the protection provided by GitHub's domain ownership verification.*


### Security Best Practices

To reduce the risk of domain and subdomain takeover, I follow several fundamental security practices:

- Verify domain ownership with the hosting provider.
- Avoid unnecessary wildcard DNS records.
- Remove DNS records associated with decommissioned services.
- Maintain the domain verification TXT record.
- Periodically review DNS configurations for stale or unauthorized records.
- Protect administrative accounts with strong authentication.

Domain verification complements these practices but does not replace proper DNS lifecycle management.


## HTTPS Implementation and TLS Certificates

To secure communications between visitors and my website, I enabled HTTPS through GitHub Pages. HTTPS uses Transport Layer Security (TLS) to encrypt data in transit, authenticate the web server, and protect transmitted data against unauthorized modification.

### TLS Certificate Provisioning

GitHub Pages automatically provisions and manages TLS certificates through Let's Encrypt, a publicly trusted certificate authority.

This eliminates the need to manually generate, install, and renew certificates while reducing the administrative overhead associated with certificate lifecycle management.

Because Cloudflare operates in DNS-only mode, TLS termination occurs directly at GitHub Pages rather than at Cloudflare's reverse proxy.

### HTTPS Enforcement

After GitHub successfully provisioned the certificate, I enabled the Enforce HTTPS option within the GitHub Pages settings.

This redirects HTTP requests to HTTPS, ensuring that website content is delivered over an encrypted connection.

To independently verify HTTPS enforcement, I used PowerShell to inspect the HTTP response headers for both HTTP and HTTPS requests.

```powershell
curl.exe -I http://mihaipopescu.net
curl.exe -I https://mihaipopescu.net
```

![HTTPS enforcement verification](/assets/images/journal/secure-professional-website/https-enforcement-verification.png)

*Verification of HTTP-to-HTTPS redirection and successful HTTPS connectivity using curl.*


### TLS Handshake

Before exchanging website content, the browser and web server establish a secure connection through a TLS handshake.

The process involves:

1. Negotiating supported TLS parameters.
2. Presenting the server's digital certificate.
3. Validating the certificate's authenticity, hostname, and expiration date.
4. Establishing shared encryption keys.
5. Exchanging encrypted application data.

This process provides confidentiality, integrity, and server authentication without requiring visitors to manually configure encryption.

![TLS 1.3 handshake sequence](/assets/images/journal/secure-professional-website/tls-handshake-diagram.png)

*Simplified TLS 1.3 handshake illustrating certificate validation, key establishment, and encrypted HTTPS communication.*


### Security Considerations

Although HTTPS protects data in transit, it does not protect against every type of cyberattack.

HTTPS must be complemented by secure account management, proper DNS configuration, dependency management, and secure application development practices.

For my current static website architecture, managed TLS certificates provide an effective balance between security, reliability, and administrative simplicity.