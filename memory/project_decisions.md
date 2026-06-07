---
name: project-decisions
description: Key decisions and open items for Diagnostic Infiltration build
metadata:
  type: project
---

Auth: custom JWT with jose (NOT NextAuth — incompatible with Next.js 16 proxy.ts naming). Session in HttpOnly cookie. DAL in lib/dal.ts with verifySession().

Image storage: local disk (/public/uploads or similar) for v1.

Language: French-only v1, schema is locale-ready for future EN.

WhatsApp: included at launch.

Phone/WhatsApp placeholder: +41 22 000 00 00 — replace before go-live.

Route groups: (marketing) for public pages, admin/* for back-office.

DB scripts: npm run db:push / db:generate / db:migrate / db:studio.

Completed milestones: Foundation (DB schema, Drizzle, session, proxy), Design system + shell (color tokens, header, mobile nav drawer, footer, sticky CTA, marketing layout).

Next milestones: Content model + admin core → Public page templates → Lead generation pipeline → Technical SEO.
