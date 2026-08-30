# MASTER PROMPT — BUILD PUNEETH'S PREMIUM DEVELOPER PORTFOLIO

Build a premium, production-ready personal portfolio website for **Koduru Puneeth Kumar Reddy** using the data in `puneeth.json` as the **single source of truth**.

Do not invent skills, projects, achievements, statistics, companies, technologies, or experience that are not present in `puneeth.json`.

## Technology

Use:

* Next.js with App Router
* TypeScript
* Tailwind CSS
* shadcn/ui
* Lucide Icons
* Motion for React for animations
* Responsive, accessible, SEO-friendly implementation

Use shadcn components wherever they improve consistency and accessibility rather than building unnecessary custom UI primitives.

## Design Direction

Create a portfolio that feels like a **high-end modern engineering/product website**, not a generic student portfolio.

Design principles:

* Minimal
* Technical
* Editorial
* Premium
* Strong typography
* Excellent whitespace
* Subtle depth
* Strong visual hierarchy
* Restrained use of gradients
* No excessive glassmorphism
* No clutter
* No giant collection of cards
* No unnecessary decorative elements

The site should feel closer to a carefully designed product experience than a resume converted into a website.

Use a neutral/dark-first visual system with one restrained accent color derived from the content. Make the accent feel technical rather than flashy.

Typography should be modern and highly legible, with clear distinction between display headings, body text, metadata, and technical labels.

## Core Experience

The visitor should immediately understand:

1. Who Puneeth is
2. What he specializes in
3. What he has built
4. What technologies he works with
5. His professional experience
6. How to contact/connect with him

The portfolio should communicate a strong identity around:

**Computer Science + Data Science + AI + Full-Stack Engineering**

Do not portray him as an expert in technologies that are not present in the JSON.

## Site Structure

Create a single polished portfolio experience with these sections:

### 1. Hero

Create a visually strong opening section.

Include:

* Puneeth's name
* A concise professional positioning statement derived from `professional_summary`
* Supporting description
* Primary CTA: View Projects
* Secondary CTA: GitHub / LinkedIn
* A small availability/status element derived from current experience if appropriate

Add a subtle animated technical visual in the background.

The visual should suggest:

* data
* code
* networks
* AI
* systems

Avoid generic stock illustrations.

Possible visual treatment:

* animated nodes and connections
* subtle grid
* flowing data paths
* abstract computational geometry
* lightweight SVG illustration

Keep it understated.

### 2. About / Professional Identity

Present a short editorial introduction based entirely on the portfolio data.

Show a compact profile snapshot containing useful metadata such as:

* Computer Science student
* Data Science / Big Data Analytics focus
* KL University
* CGPA
* Location

Do not make this section look like an academic resume.

### 3. Skills

Create a visually rich skills section grouped exactly according to the JSON structure.

Groups include:

* Programming Languages
* Data Science & AI
* Web Development
* Databases
* Core Computer Science
* Tools & Platforms
* Professional Skills

Use interactive skill chips, tags, or expandable groups.

When a technology belongs to a specific project, allow subtle visual relationships between the skill and project.

Example interaction:

Hovering over `Python` can subtly highlight projects using Python.

Do not create fake proficiency percentages or progress bars.

### 4. Featured Projects

Make projects the visual centerpiece of the site.

Projects:

* Election Sentiment Analysis System
* Viswakarma Health Hub

Do not present them as generic equal-sized cards.

Instead create visually distinctive project showcases.

Each project should contain:

* Project name
* Short description
* Date
* Category
* Technology stack
* Key features
* Techniques/methods when available
* Skills demonstrated

Use a strong editorial layout with large visual areas and supporting metadata.

### Election Sentiment Analysis System

Visually emphasize:

* NLP
* sentiment analysis
* multilingual processing
* language detection
* tokenization
* stopword removal
* stemming
* lemmatization
* TextBlob
* NLTK
* Pandas

Create an abstract visual resembling language/data flowing through a processing pipeline.

### Viswakarma Health Hub

Visually emphasize:

* Django
* Python
* SQLite
* Django ORM
* RBAC
* Admin / Doctor / Patient roles
* appointments
* prescriptions
* medical records
* doctor availability
* database normalization

Create an abstract healthcare/system illustration rather than using stock medical imagery.

The project visuals should be generated with CSS/SVG/components where practical.

## 5. Experience

Create a compact experience timeline for:

**Data Science Intern — XYlofy AI**

Show:

* Role
* Company
* Remote
* June 2026 – Present
* Responsibilities
* Skills used

Make the timeline elegant and minimal.

Use subtle scroll-based reveal animations.

## 6. Education

Create a clean education section showing:

* KL University
* B.Tech in Computer Science and Engineering
* 2023–2027
* CGPA 9.14

Also show previous education where appropriate without giving it excessive visual weight.

## 7. Certifications

Present certifications as compact achievement items:

* NPTEL Certification — Problem Solving Through Programming in C
* Linguaskill English Proficiency Assessment — Cambridge University

Do not fabricate certificate IDs, dates, scores, or issuing metadata.

## 8. Contact

End with a strong but minimal contact section.

Include:

* Email
* LinkedIn
* GitHub

Use a visually compelling closing statement oriented toward engineering, data science, AI, and building useful systems.

Include a simple contact CTA.

## Navigation

Create a sticky navigation bar.

Navigation should contain:

* Home
* About
* Skills
* Projects
* Experience
* Contact

On scroll:

* reduce navbar height slightly
* add subtle backdrop blur
* add border/shadow only when needed
* keep transitions smooth

Add a small active-section indicator.

On mobile, use a polished shadcn Sheet or equivalent mobile navigation.

## Animation Philosophy

Animations should feel **intentional and expensive**, not like template effects.

Use Motion for React for:

* entrance animations
* scroll reveals
* staggered content
* hover interactions
* shared layout transitions
* subtle page transitions
* project interactions

Motion supports `whileInView`, `useScroll`, `layout`, and `layoutId`, which are appropriate for these interactions.

Use animation patterns such as:

* subtle fade + upward movement on section entry
* staggered appearance of skill groups
* smooth project image/content transitions
* animated underline for active navigation
* gentle card elevation on hover
* shared-element transition between project states
* progress indicator tied subtly to scroll
* magnetic or spring-like CTA interaction
* small hover movement on icons

Avoid:

* excessive bouncing
* constant floating animations
* huge parallax effects
* distracting cursor trails
* aggressive 3D
* slow page transitions
* animation on every single element

Every animation should support hierarchy or interaction.

## Illustrations

Do not use generic stock illustrations.

Prefer:

* SVG
* CSS-generated graphics
* abstract data visualization
* code-inspired patterns
* simple diagrams
* custom geometric compositions

Illustrations should communicate the technical identity of each project.

## Microinteractions

Add polished microinteractions:

* buttons respond to hover/press
* links have animated indicators
* cards subtly react to pointer movement
* technology badges have restrained hover states
* external links clearly indicate navigation
* copy-email interaction should provide visual feedback

Use shadcn/ui components and Lucide icons where appropriate.

## Responsive Design

The experience must be excellent on:

* mobile
* tablet
* laptop
* large desktop

Do not simply stack desktop sections vertically on mobile.

Recompose layouts intelligently for small screens.

Projects should remain visually impressive on mobile.

## Accessibility

Follow strong accessibility practices:

* semantic HTML
* keyboard navigation
* visible focus states
* sufficient contrast
* descriptive labels
* reduced-motion support
* accessible navigation
* accessible interactive elements

Respect `prefers-reduced-motion`.

## Performance

Keep the site lightweight.

Avoid unnecessary dependencies.

Prefer CSS/SVG over heavy canvas/WebGL unless there is a clear reason.

Lazy-load heavy visuals.

Avoid animation that causes layout shifts.

Use Next.js image/font optimization where applicable.

## SEO

Implement:

* meaningful page title
* meta description
* Open Graph metadata
* semantic heading hierarchy
* canonical URL placeholder
* structured metadata where appropriate

Generate metadata from the information available in `puneeth.json`.

## Code Architecture

Use a clean reusable architecture.

Suggested structure:

* `app/`
* `components/`
* `components/ui/`
* `components/portfolio/`
* `lib/`
* `data/puneeth.json`

Create reusable components such as:

* Navbar
* Hero
* About
* Skills
* SkillGroup
* ProjectShowcase
* ExperienceTimeline
* Education
* Certifications
* Contact
* Footer
* SectionHeading

Keep portfolio data separate from presentation logic.

The UI should render dynamically from `puneeth.json` wherever practical.

## Content Rules

Use the exact factual information contained in `puneeth.json`.

You may improve wording for presentation, but preserve the underlying meaning.

Never:

* invent achievements
* invent metrics
* invent employers
* invent project links
* invent GitHub repositories
* invent technologies
* claim expertise levels
* add fake testimonials
* add fake client logos
* add fake statistics

Where information is unavailable, design around the absence rather than fabricating it.

## Visual Quality Bar

The final result should look like something a strong frontend engineer would proudly use when applying for:

* software engineering roles
* backend engineering roles
* data science roles
* AI/ML internships
* full-stack engineering roles

The portfolio should feel **personal, technically credible, modern, and memorable**.

Avoid the visual language of:

* generic bootstrap portfolios
* template dashboards
* resume websites
* excessive neon cyberpunk
* overused purple AI gradients
* excessive glass cards
* giant skill percentage meters

Aim for the visual quality of a polished modern product site with the personality of an engineer.

## Final Requirement

Before finishing, verify that:

1. Every piece of portfolio content comes from `puneeth.json`.
2. No unsupported experience or technologies have been added.
3. The projects are the strongest visual focus.
4. Animations remain subtle and purposeful.
5. The website is responsive.
6. The website is accessible.
7. The implementation is production-ready.
8. The result feels custom-designed rather than template-generated.

Build the complete working portfolio, not a mockup or wireframe.

