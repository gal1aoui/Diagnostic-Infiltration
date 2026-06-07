---
name: project-stack
description: Tech stack and key architectural decisions for Diagnostic Infiltration website
metadata:
  type: project
---

Next.js 16.2.7 (App Router), React 19, TypeScript, Tailwind v4, Biome (not ESLint/Prettier), shadcn base-lyra style (uses @base-ui/react + Phosphor icons — NOT Radix UI), Zod v4, Drizzle ORM + mysql2, MySQL diag_dev database, TanStack Query + TanStack Form, jose for JWT sessions.

**Why:** User chose this stack; base-lyra uses @base-ui/react instead of the traditional Radix-based shadcn.

**How to apply:** Always use `render` prop (not `asChild`) on Base UI components. Phosphor icons import from `@phosphor-icons/react/dist/ssr` in server components. Next.js 16 uses `proxy.ts` (not `middleware.ts`), params/searchParams are Promises, cookies()/headers() must be awaited.
