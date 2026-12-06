# Release Notes

This release captures the repository's first 55 commits, from the initial project setup through December 6, 2026. No earlier release or release tag was found.

## Highlights

- Built the personal website on Next.js, React, and TypeScript, with site-wide styling, theme support, metadata, reusable UI components, and a custom not-found page.
- Added a Markdown-powered blog with an index, dynamic post pages, metadata, generated cover images, an RSS feed, and four new posts.
- Added interactive features for reactions, post views, newsletter subscriptions, recent GitHub activity, and custom badges.
- Added portfolio content and supporting pages, including the CV, avatars, icons, Impressum, and Privacy Policy.
- Added motion and utility components, including reveal animations, a magnification effect, and Markdown copying for LLMs.

## Complete Commit Coverage

Every commit is represented below, grouped by area. Commit subjects are retained for traceability.

### Project setup and shared components

- `a6a75be` — Add initial README for personal site setup
- `7a196f7` — Add package.json with project dependencies and scripts
- `3ead52e` — Add initial components.json configuration file
- `2b96e9b` — Add ESLint configuration for Next.js projects
- `ce6de19` — Add tsconfig.json with TypeScript configuration
- `6fc90b5` — Add Next.js configuration in next.config.ts
- `e266bad` — Create fonts.ts to include Inter font
- `5b4f21d` — Add site and social configuration in site.ts
- `bffc77c` — Add BrandIcon component for social media platforms
- `d388290` — Add LegalPage and Mark components for legal content
- `a4c0c03` — Add ThemeProvider component for theme management
- `65ce0f9` — Add buttonVariants for button component styling
- `d1d569a` — Add Tooltip components with provider and content
- `85e94ab` — Add global CSS styles with Tailwind and animations
- `11dc357` — Add global not found page component
- `74b41f0` — New Icons

### Website and page layout

- `8b0b880` — Add RootLayout component with metadata and theme provider
- `8dd8a53` — Add home page component with sections and layout
- `8b1f17a` — Add Impressum page with legal information
- `2004335` — Add Datenschutzerklärung page with legal information
- `43d5fb1` — Add ViewCount component to display view counts
- `9d4cc5f` — Add LastPush component to display recent GitHub pushes
- `a77576f` — New Avatar
- `49a165c` — New Avatars
- `58fe883` — Add The CV

### Blog and publishing

- `c01c4a8` — Add blog post handling functions and types
- `1630632` — Create blog index page with post display
- `94c7cb5` — Add blog post page with metadata and components
- `9efdbad` — Add cover image generation for blog posts
- `570981f` — Create blog layout component with metadata
- `671ac95` — Add RSS feed generator at /feed.xml
- `a20f9b5` — Add dynamic route for Markdown posts
- `b1615fa` — Add README.md with routing information
- `c9b8477` — Add blog post about minimalism in design
- `850dda0` — Add blog post about rebuilding the website
- `8f9810f` — Add blog post about starting Velmont
- `d883716` — Add blog post on font differences across devices
- `0798846` — Add README with blog post directory information

### Interactions and API routes

- `24e1b48` — Add custom reaction icons with SVG components
- `09c57d5` — Implement Reactions component for user interactions
- `ff5bb6d` — Add newsletter subscription component
- `afe7fed` — Implement GET and POST routes for reactions
- `084aebf` — Add newsletter subscription route with API integration
- `56b04d8` — Implement GET endpoint for post view counts
- `6ad78a4` — Implement POST route to track post views
- `34c8fc1` — Add README for reactions API route
- `b73d0a7` — Implement GitHub events API route
- `3af9e98` — Implement badge.js for displaying custom badge

### Effects, animations, and utilities

- `3edfdfe` — Add CopyForLLM component for Markdown copying
- `a405622` — Implement Lens component for magnification effect
- `f067906` — Add RevealText and RevealWords components

### Other updates and configuration

- `1d44d21` — Update print statement from 'Hello' to 'Goodbye'
- `c00547c` — Update print statement to say 'Goodbye World'
- `0804098` — Update print statement from 'Hello' to 'Goodbye'
- `a4d91fb` — Create env.example for environment variable setup
