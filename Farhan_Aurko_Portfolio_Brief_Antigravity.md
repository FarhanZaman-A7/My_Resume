# Farhan Zaman Aurko --- Professional Portfolio Website

## Project Brief & Build Specification for Google Antigravity

> **Instruction to Antigravity:** Treat this document as the project
> brief and source of truth. First inspect the existing workspace, then
> plan and build the complete portfolio. Do not invent credentials,
> achievements, project features, metrics, repository links, dates, or
> experience. Where information is missing, use clearly marked editable
> placeholders in the content configuration and keep the UI polished
> without displaying fake data.

------------------------------------------------------------------------

# 1. Project Goal

Build a polished, professional, responsive personal portfolio website
for **Farhan Zaman Aurko**, a Computer Science and Engineering
undergraduate at **Gopalganj Science and Technology University (GSTU),
Bangladesh**.

The website should communicate:

-   What I am interested in and what kind of engineer I am becoming.
-   What I have built and contributed to.
-   My technical skills and computer science foundations.
-   My hackathon experience and achievements.
-   What I am currently learning, particularly systems, Linux, and
    cybersecurity.
-   How recruiters, developers, collaborators, and potential clients can
    contact me.

This must feel like a thoughtfully designed professional portfolio---not
a generic developer template, a flashy landing page, or a fake
senior-engineer profile.

## Primary positioning

**Computer Science Undergraduate \| Software Developer \| Systems &
Backend Enthusiast**

Present me as an emerging software engineer with interests across:

1.  Systems programming and low-level computing.
2.  Backend and software engineering.
3.  Cybersecurity and computer systems.
4.  Data structures, algorithms, and problem-solving.
5.  Collaborative product development and hackathons.

Cybersecurity is an area of interest and exploration. Do not present me
as a cybersecurity professional, penetration tester, or security expert
unless I later provide verified experience that supports such a claim.

------------------------------------------------------------------------

# 2. Design Direction

## Chosen style: Minimal Dark Editorial

The design must follow a **minimal dark editorial** visual identity.

### Visual principles

-   Sophisticated, restrained, clean, and professional.
-   Dark charcoal or near-black background.
-   High-contrast off-white typography.
-   Muted gray secondary text.
-   One restrained accent color, used sparingly.
-   Strong typographic hierarchy and generous whitespace.
-   Editorial-style layouts, clear alignment, and intentional spacing.
-   Subtle borders and understated surfaces rather than excessive cards.
-   Minimal, purposeful animation.
-   Strong readability and excellent accessibility.

### Suggested design tokens

Use these as a starting point and refine them consistently:

-   Main background: `#0B0B0C` or similarly deep charcoal.
-   Surface background: `#121214`.
-   Primary text: `#F2F0EB`.
-   Secondary text: `#A3A3A3`.
-   Muted text: `#737373`.
-   Borders: `rgba(255,255,255,0.10)`.
-   Accent: restrained warm gray, muted lime, or a subtle muted blue.
    Choose **one** accent and use it consistently.

Avoid: - Rainbow gradients. - Excessive neon colors. - Glassmorphism
everywhere. - Overloaded dashboards. - Unnecessary 3D objects. - Generic
stock photos of programmers. - Huge animated backgrounds. - Too many
rounded cards. - Fake terminal windows used only as decoration. -
Excessive scroll-jacking or cursor effects.

### Typography

Use a refined combination: - A high-quality sans-serif for headings and
body text. - An understated monospace font for small technical labels,
metadata, and code-related details.

Typography should be a major part of the visual identity. Use responsive
type scales and comfortable line lengths.

### Inspiration keywords

Minimal editorial design, dark portfolio, Swiss-inspired typography,
refined developer portfolio, restrained technical details, modern
independent engineer website.

Do not copy an existing portfolio. Create an original design using these
principles.

------------------------------------------------------------------------

# 3. Brand Voice and Writing Style

The writing should be:

-   Clear, confident, thoughtful, and grounded.
-   Professional without sounding corporate or exaggerated.
-   Curious and technically minded.
-   Concise on the homepage, with more detail on project case-study
    pages.
-   Written in first person where appropriate.

Avoid generic phrases such as: - "I am a passionate and dedicated
developer." - "I can do anything." - "I am an expert in every
technology." - "Turning coffee into code."

Do not claim professional employment, production-scale experience,
advanced expertise, or measurable results without evidence.

------------------------------------------------------------------------

# 4. Homepage Content and Structure

Build a polished single-page homepage with a clear navigation system.
Individual project detail pages may be added for deeper case studies.

## 4.1 Navigation

Name/wordmark: **FARHAN ZAMAN AURKO**

Navigation: - Home - About - Projects - Achievements - Learning -
Contact

Include a clear contact action such as **Let's Connect**.

Requirements: - Sticky or thoughtfully positioned navigation. - Smooth
section navigation. - Mobile menu that works accessibly. - Active
section indication where appropriate. - Keyboard accessible controls.

## 4.2 Hero section

The hero should immediately communicate my identity and direction.

Suggested headline:

**Building systems.\
Exploring technology.\
Solving problems.**

Suggested supporting text:

"I'm a Computer Science and Engineering undergraduate at Gopalganj
Science and Technology University, interested in systems programming,
backend engineering, and the fundamentals behind the software we use. I
enjoy building practical projects, solving problems, and continuously
exploring how technology works."

Short role line:

**CSE Undergraduate · Software Developer · Systems & Backend
Enthusiast**

Primary CTA: - Explore Projects

Secondary CTA: - Get in Touch

Include understated links/icons for: - GitHub - LinkedIn - Email

Do not display broken or invented social links. Keep unknown URLs in a
central configuration file as empty values or clearly labelled
placeholders. Hide links that have not been configured.

Optional small availability/status line: "Currently learning and
building." Do not claim that I am available for work unless I confirm
it.

## 4.3 About section

Heading: **A little about me**

Content direction:

"I'm currently pursuing a B.Sc. in Computer Science and Engineering at
Gopalganj Science and Technology University. My interests lie in
understanding how software works beneath the surface and using that
understanding to build useful applications.

I work with programming languages and tools across systems, backend, and
web development. I am particularly interested in low-level programming,
memory management, Linux, backend architecture, and cybersecurity
fundamentals.

Outside individual projects, I enjoy learning computer science concepts,
practicing data structures and algorithms, and collaborating with teams
to turn ideas into working products."

This is editable draft copy. Keep it truthful and do not add unverified
personal details.

Include a compact education entry:

-   **Gopalganj Science and Technology University**
-   Bachelor of Science in Computer Science & Engineering
-   2024 -- Present
-   Bangladesh

Do not hardcode a year-of-study label that will become outdated. If a
year/semester is shown, make it editable.

## 4.4 Featured projects section

Heading: **Selected work**

Intro: "A selection of projects that reflect my interests in software
engineering, systems, and practical problem-solving."

Show three primary projects prominently: 1. Silent Crisis 2. Custom
Memory Allocator & Data Engine 3. BengalFlare --- NASA Space Apps
Challenge 2026

A fourth project, Nexus Pay, may be included only after its description
and details are supplied.

Each project preview should contain: - Project title. - One-sentence
summary. - Category. - Technologies. - What I contributed / built (only
verified details). - Repository link, if available. - Live demo link, if
available. - "Read case study" link when a detail page exists.

Do not fabricate screenshots, logos, repository URLs, live URLs, team
roles, or results. Use elegant typographic project panels or neutral
visual treatments until real assets are added.

### Project 1 --- Silent Crisis

**Title:** Silent Crisis\
**Subtitle:** Scalable Mental Health & Welfare Framework

Resume-supported description: "An accessible support framework designed
to provide low-bandwidth mental health and welfare support for
industrial workers."

Resume-supported technical details: - C - Node.js - RESTful APIs -
PostgreSQL - Git - Lightweight backend services and data workflows. -
Privacy-aware data handling. - Offline-first data caching. -
Collaborative version control and demo deployment.

Present this as a project built to address access and connectivity
constraints. Do not invent user counts, deployment scale, clinical
outcomes, or claims of real-world adoption.

Potential case-study structure: 1. Problem context. 2. Project
objective. 3. My contribution. 4. Technical approach. 5. Key
implementation details. 6. What I learned. 7. Repository/demo links.

Mark any missing details as editable content rather than inventing them.

### Project 2 --- Custom Memory Allocator & Data Engine

**Title:** Custom Memory Allocator & Data Engine\
**Subtitle:** Exploring dynamic memory management in C

Resume-supported technical details: - C - POSIX APIs - Linux - GCC -
Makefiles - Custom dynamic heap memory manager simulating `malloc` and
`free`. - Block splitting and coalescing. - Work on reducing memory
fragmentation. - Allocation-throughput benchmarking against standardized
workloads in Linux environments.

This project should receive a particularly strong technical presentation
because it demonstrates an interest in computer science fundamentals and
systems programming.

Possible visual: A simple, accurate, custom diagram showing a heap
divided into allocated and free blocks, then demonstrating splitting and
coalescing. The diagram must be technically correct and clearly
labelled. Do not invent allocator internals that have not been
confirmed.

Potential case-study sections: 1. Why memory allocation matters. 2.
Project objective. 3. Heap/block representation. 4. Allocation and
deallocation approach. 5. Splitting and coalescing. 6. Benchmarking
approach. 7. Challenges and lessons learned. 8. Repository link.

Do not invent performance numbers or claim the allocator outperforms
standard `malloc`.

### Project 3 --- BengalFlare

**Title:** BengalFlare\
**Subtitle:** Harmonization of MODIS and VIIRS Hot Spots

Context: A team project for NASA Space Apps Challenge 2026, based on the
challenge concerning harmonization of MODIS and VIIRS hot spots.

Known project website: https://bengalflare.vercel.app/

Known team name: **Bengal Flair**

Present it as a collaborative challenge project. Do not imply NASA
employment, endorsement, official partnership beyond the challenge
context, or an award unless verified.

Possible content: - Challenge and problem context. - Why harmonizing
satellite hotspot observations matters. - The team's proposed
solution. - My actual responsibilities and contributions (leave editable
until confirmed). - Technologies and datasets actually used (verify from
project files before listing). - Screenshots of the real website. - Team
collaboration and lessons learned. - Live project link.

Important: inspect the existing project website or project materials if
available in the workspace before writing detailed technical claims. Do
not assume the exact architecture, datasets, features, or my personal
role.

### Project 4 --- Nexus Pay (optional / pending details)

The resume lists "Nexus Pay" but contains no description or technology
details.

Do not create a detailed project card based on assumptions. Keep it in a
hidden or draft content state until I provide: - What it does. - My
contribution. - Technologies. - Repository/demo links. - Current status.

## 4.5 Achievements section

Heading: **Milestones & recognition**

Use a clean editorial timeline or compact list.

Verified resume information: - **1st Runners-Up --- PSTU National AI
Hackathon, Product Building Track** - **CSE Fest Hackathon ---
Participant / Finalist**, presenting scalable socio-technical
solutions. - **Competitive Programming** --- Regular problem-solving
practice using C/C++ on Codeforces and Beecrowd.

Requirements: - Do not invent dates, ranks beyond the stated runner-up
position, certificate links, or event details. - Keep dates editable and
omit them when unknown. - Use a certificate/image only when a real asset
is provided. - Clearly distinguish awards from participation and ongoing
practice.

## 4.6 Technical skills section

Heading: **Tools & technologies**

Use grouped, readable text lists rather than inflated skill meters or
arbitrary percentages.

Resume-supported skills:

### Programming languages

-   C
-   C++
-   Python
-   Java
-   SQL
-   JavaScript
-   HTML5
-   CSS3

### Frameworks and libraries

-   Next.js
-   React
-   Tailwind CSS
-   shadcn/ui
-   Framer Motion

The resume specifies Next.js 15 and React 19. Verify compatibility and
current project versions before using them in the website itself.

### Backend and systems

-   RESTful APIs
-   Node.js
-   PostgreSQL
-   SQLite
-   Systems programming
-   Memory management

### Developer tools

-   Git
-   GitHub
-   VS Code
-   Linux
-   Bash
-   GCC/Clang
-   Makefiles

### Computer science foundations

-   Data Structures & Algorithms
-   Object-Oriented Design
-   Discrete Mathematics
-   Database Systems

Important: - Do not show proficiency percentages. - Do not imply mastery
of every listed technology. - Organize skills by category and keep the
display uncluttered. - Allow easy updates through a central data file.

## 4.7 Currently exploring / learning section

Heading: **Currently exploring**

This section should show the direction of my learning journey without
presenting learning interests as professional experience.

Suggested topics: - Cybersecurity fundamentals. - Linux and system
internals. - Computer networking. - Backend architecture. - Data
structures and algorithms. - Docker and containerization. - Distributed
systems fundamentals.

Cybersecurity subtopics may include: - Networking fundamentals: TCP/IP,
DNS, HTTP/HTTPS. - Linux permissions, processes, and system
administration. - Web application security fundamentals. - OWASP Top
10. - Ethical security testing in authorized labs. - Hands-on learning
through platforms such as TryHackMe, Hack The Box, and CTFs, only when I
have actually started or completed relevant work.

Use labels such as "Exploring", "Learning", or "Next up". Do not display
fake progress bars, completed certifications, or lab achievements.

Optionally include a "Learning notes" area that can later link to
technical articles or writeups.

## 4.8 Contact section

Heading: **Have an idea or want to connect?**

Suggested copy: "I'm always interested in connecting with people who
enjoy building, learning, and exploring technology."

Provide: - Email link. - GitHub link. - LinkedIn link.

Use only verified contact details. The resume currently lists: - Email:
`farhandaddy948@gmail.com`

The resume lists GitHub and LinkedIn as placeholders (`/yourhandle` and
`/in/yourhandle`). Do not publish those placeholders as working links.
Hide the links until real profile URLs are configured.

Do not expose the phone number by default unless I explicitly choose to
display it.

A contact form is optional. If implemented, it must actually work
through a configured service or server endpoint. Do not create a fake
form that displays a success message without sending anything. A simple
email CTA is acceptable for the first version.

------------------------------------------------------------------------

# 5. Site Architecture and Pages

Recommended initial structure:

-   `/` --- Main portfolio homepage.
-   `/projects/silent-crisis` --- Silent Crisis case study.
-   `/projects/memory-allocator` --- Memory allocator case study.
-   `/projects/bengalflare` --- BengalFlare case study.

Only create project detail pages when there is enough verified content
to make them useful. Otherwise, build the homepage project section first
and keep the project data ready for future expansion.

Optional future routes: - `/writing` --- Technical notes and learning
writeups. - `/uses` --- Tools and development setup.

Do not build these optional pages unless the core portfolio is complete
and they can contain real content.

------------------------------------------------------------------------

# 6. Recommended Technology Stack

Use a modern, maintainable stack suitable for a personal portfolio:

-   **Next.js** --- React framework.
-   **TypeScript** --- Type safety.
-   **Tailwind CSS** --- Styling.
-   **Framer Motion** --- Subtle animations, if useful and compatible.
-   **Lucide React** --- Icons.
-   **Vercel** --- Deployment.
-   **GitHub** --- Version control.

Use the current stable and mutually compatible versions when
initializing a new project. If an existing workspace already contains a
project, inspect it and avoid replacing working configuration without
reason.

Keep the site lightweight. Do not add a database, authentication, or a
complex backend unless a real requirement emerges.

## Suggested code organization

Keep content separate from presentation. For example:

``` text
src/
  app/
    layout.tsx
    page.tsx
    projects/
      [slug]/
        page.tsx
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      About.tsx
      Projects.tsx
      Achievements.tsx
      Skills.tsx
      Learning.tsx
      Contact.tsx
    ui/
  data/
    profile.ts
    projects.ts
    achievements.ts
    skills.ts
  lib/
  styles/
```

Adapt this structure to the framework conventions and existing
workspace.

Create one central content/configuration source for: - Name and
professional headline. - Biography. - Education. - Email and social
links. - Project content and URLs. - Achievements. - Skills. - Learning
topics.

This should make it easy for me to update the portfolio without editing
many components.

------------------------------------------------------------------------

# 7. Interaction and Motion

Use motion sparingly and purposefully.

Good options: - Subtle fade/translate reveal as sections enter the
viewport. - Gentle hover states on project links. - Underline or border
transitions. - Smooth anchor scrolling. - Small, restrained navigation
transitions. - A tasteful page transition only if it does not harm
usability.

Avoid: - Long intro animations that delay content. - Constantly moving
backgrounds. - Excessive parallax. - Scroll-jacking. - Animations that
make text difficult to read. - Motion that causes layout shifts.

Respect `prefers-reduced-motion`.

The site must remain fully usable if animations are disabled.

------------------------------------------------------------------------

# 8. Responsive Design

The website must be excellent on: - Large desktop. - Standard laptop. -
Tablet. - Mobile phones.

Mobile is not an afterthought.

Requirements: - No horizontal overflow. - Readable typography at every
viewport. - Responsive project layouts. - Proper mobile navigation. -
Comfortable touch targets. - Images and diagrams scale correctly. - No
content hidden behind fixed navigation. - Avoid overly dense skill
grids.

Test at representative mobile, tablet, and desktop widths.

------------------------------------------------------------------------

# 9. Accessibility, SEO, and Performance

## Accessibility

-   Semantic HTML.
-   Correct heading hierarchy.
-   Keyboard navigability.
-   Visible focus states.
-   Sufficient color contrast.
-   Descriptive link labels.
-   Useful alt text for meaningful images.
-   Accessible mobile navigation.
-   Reduced-motion support.

## SEO

Set: - Page title: `Farhan Zaman Aurko | Software Developer` - A
concise, accurate meta description. - Open Graph title, description, and
image. - Favicon / site icon. - Canonical URL after the domain is
chosen. - Appropriate heading structure.

Do not add fake testimonials, ratings, or structured data.

## Performance

-   Optimize images.
-   Use modern image formats where appropriate.
-   Avoid unnecessary dependencies.
-   Lazy-load below-the-fold media.
-   Minimize client-side JavaScript.
-   Avoid layout shifts.
-   Keep animations efficient.
-   Aim for strong Lighthouse performance, accessibility, best
    practices, and SEO scores.

------------------------------------------------------------------------

# 10. Assets and Content Management

Create an organized assets directory.

Suggested structure:

``` text
public/
  images/
    profile/
    projects/
      silent-crisis/
      memory-allocator/
      bengalflare/
    achievements/
  icons/
  og/
```

Do not use random stock photos to fill empty spaces.

Preferred assets: - A real professional portrait, if I provide one. -
Actual project screenshots. - Real architecture diagrams. - Genuine
hackathon photographs. - Real certificates or award images.

If assets are missing: - Use a typography-led layout. - Use simple CSS
shapes or accurate diagrams where useful. - Keep the design visually
complete without pretending placeholder content is real. - Make it easy
to replace placeholders later.

------------------------------------------------------------------------

# 11. Content Accuracy Rules --- Extremely Important

The portfolio must be honest and verifiable.

1.  Do not invent project features, metrics, users, revenue, impact, or
    performance improvements.
2.  Do not invent employers, internships, clients, or professional work
    experience.
3.  Do not invent certifications or cybersecurity achievements.
4.  Do not claim that I am an expert in technologies merely because they
    appear in my resume.
5.  Do not invent GitHub repositories, LinkedIn URLs, or contact
    details.
6.  Do not describe team achievements as solely my individual work.
7.  Distinguish clearly between what the team built and what I
    personally contributed.
8.  Keep unknown details in editable placeholders or omit them from the
    public UI.
9.  Do not display unfinished project information as completed work.
10. Do not imply NASA employment or endorsement because BengalFlare was
    developed for a NASA Space Apps Challenge.
11. Do not publish my phone number unless I explicitly approve it.
12. Use the resume and project materials as evidence; ask me when an
    important detail is missing.

------------------------------------------------------------------------

# 12. Development Workflow for Antigravity

Do not try to generate the entire site in one unstructured step.

Work in deliberate phases.

## Phase 1 --- Inspect and plan

1.  Inspect the current workspace.
2.  Identify whether a Next.js project already exists.
3.  Review existing dependencies and conventions.
4.  Create a concise implementation plan.
5.  Identify missing content and assets.
6.  Create the central content configuration.
7.  Do not overwrite existing work without explaining why.

## Phase 2 --- Establish the design system

1.  Set typography.
2.  Define colors and spacing.
3.  Establish layout widths and responsive breakpoints.
4.  Create buttons, links, section labels, and reusable project
    elements.
5.  Verify the visual direction against the Minimal Dark Editorial
    brief.

## Phase 3 --- Build the homepage

Implement in this order: 1. Navigation. 2. Hero. 3. About and education.
4. Featured projects. 5. Achievements. 6. Skills. 7. Currently
exploring. 8. Contact. 9. Footer.

Make each section responsive and accessible before moving on.

## Phase 4 --- Project case studies

Build detailed project pages using reusable templates.

Start with the Memory Allocator and Silent Crisis. Add BengalFlare after
inspecting the actual project materials and confirming my contribution.

## Phase 5 --- Polish

-   Refine spacing and typography.
-   Add subtle motion.
-   Check visual consistency.
-   Optimize images.
-   Improve mobile layout.
-   Check empty and missing content states.
-   Remove unnecessary UI elements.

## Phase 6 --- Test and verify

Run the available project checks: - TypeScript checks. - Linting. -
Production build. - Link validation where possible. - Responsive
testing. - Keyboard navigation. - Accessibility review. - Lighthouse
audit if available.

Fix errors rather than merely reporting them.

## Phase 7 --- Deployment preparation

Prepare the project for deployment to Vercel.

Document: - How to run locally. - How to build for production. -
Required environment variables, if any. - How to update profile and
project content. - How to deploy.

Do not deploy publicly, purchase a domain, or change external account
settings without my authorization.

------------------------------------------------------------------------

# 13. Definition of Done

The first version is complete when:

-   The site clearly communicates my identity within a few seconds.
-   The visual design consistently follows Minimal Dark Editorial.
-   All core sections are present.
-   The three primary projects are presented accurately.
-   Achievements are clearly distinguished from participation and
    ongoing practice.
-   Skills are grouped without fake proficiency ratings.
-   Cybersecurity appears as an honest learning interest.
-   Unknown links are hidden rather than broken.
-   The site works on mobile, tablet, and desktop.
-   Navigation and CTAs work.
-   The site is accessible and keyboard usable.
-   There are no obvious console errors or broken layouts.
-   The production build succeeds.
-   Content can be updated from central data files.
-   There are no fabricated claims or fake assets.

------------------------------------------------------------------------

# 14. Final Instructions to Antigravity

Build this as a real, maintainable portfolio project---not just a visual
mockup.

Prioritize, in order:

1.  **Truthful and strong professional positioning.**
2.  **Excellent typography and visual hierarchy.**
3.  **Clear presentation of meaningful projects.**
4.  **Responsive, accessible user experience.**
5.  **Fast performance and maintainable code.**
6.  **Subtle, purposeful interactions.**

The result should feel like the personal website of a thoughtful,
technically curious emerging engineer: understated, credible,
distinctive, and easy to explore.

Start by inspecting the workspace and presenting a short implementation
plan. Then proceed phase by phase, keeping the website functional
throughout development.

**The central message of the portfolio:**

> Building systems. Exploring technology. Solving problems.
