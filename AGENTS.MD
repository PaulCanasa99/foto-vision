# AGENTS.md - Foto Vision Digital Coding Guidelines

## Project Overview

Foto Vision Digital is a photography studio website built with Next.js and TypeScript, focusing on a clean, professional aesthetic with a Light Theme.

## Build/Lint Commands

```bash
# Development
bun dev                 # Start Next.js dev server

# Build
bun run build           # Production build
bun start               # Start production server

# Linting
bun run lint            # Run ESLint
```

## Tech Stack

| Category  | Technology                           |
| --------- | ------------------------------------ |
| Framework | Next.js 16 (App Router, RSC)         |
| React     | React 19                             |
| Language  | TypeScript 5 (strict mode)           |
| Styling   | CSS (Global + Modules), Font Awesome |
| Fonts     | Next/Font (Outfit)                   |
| Package   | Bun                                  |

## Code Style Guidelines

- Use **2-space indentation**.

### Import Organization

Order imports as follows (no blank lines between groups):

1. React/Next.js core (`react`, `next/*`)
2. Third-party libraries
3. Local components (`@/components/*`)
4. Local utilities/hooks
5. Types

```typescript
import Link from "next/link";
import { useState } from "react";
import Header from "@/components/Header";
```

### Naming Conventions

| Element    | Convention           | Example                      |
| ---------- | -------------------- | ---------------------------- |
| Files      | PascalCase (Comp)    | `Header.tsx`, `Hero.tsx`     |
| Components | PascalCase           | `IdeaCard`, `Services`       |
| Functions  | camelCase            | `generateId`, `handleSubmit` |
| Constants  | SCREAMING_SNAKE_CASE | `MAX_ITEMS`, `API_URL`       |

### TypeScript

- Strict mode is enabled - never use `any`
- Prefer type inference; add explicit types when not obvious
- Use `React.ComponentProps<"element">` for extending HTML element props

### Framework Patterns

#### Next.js App Router

- Use `"use client"` directive at top of client components (interactive).
- Server Components by default.

#### Styling

- Global styles in `src/app/globals.css`.
- Use "pill" shape buttons and "card" based layouts.
- Primary Colors: White Background, Dark Gray Text, Brand Blue Accent.

## Directory Structure

```
src/
  app/
    layout.tsx              # Root layout with <html lang="es">
    page.tsx                # Home page assembling sections
    globals.css             # Global styles
  components/
    Header.tsx              # Navigation
    Footer.tsx              # Footer
    Hero.tsx                # Hero Section
    Services.tsx            # Service Grid
    Portfolio.tsx           # Image Gallery
    ...                     # Other sections
public/
  logo.png                  # Assets
  ...                       # Images
```

## Do's and Don'ts

**Do:**

- Use `next/link` for internal navigation.
- Use `next/image` or standard `<img>` (if optimizing later) for images.
- Keep components modular.
- Follow the Light Theme design system (White/Gray backgrounds).

**Don't:**

- Use `any` type.
- Mix heavy libraries unless necessary.
- Commit secrets.
