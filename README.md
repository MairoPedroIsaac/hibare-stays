# Hibare Stays

Website for Hibare, Kigali stays and lifestyle. Next.js (App Router, TypeScript), Postgres on Neon, Prisma ORM.

The original design export is kept in `original-design/` for reference.

## First-time setup

1. `npm install`
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your Neon connection string
   (Neon dashboard > Connect, pooled connection).
3. Create the tables: `npm run db:deploy`
4. Load the sample listings: `npm run db:seed`
5. `npm run dev` and open http://localhost:3000

## Database commands

| Command | What it does |
| --- | --- |
| `npm run db:migrate` | After changing `prisma/schema.prisma`: creates a migration and applies it |
| `npm run db:deploy` | Applies existing migrations (use on a new or production database) |
| `npm run db:seed` | Loads or refreshes the sample listings |
| `npm run db:studio` | Opens Prisma Studio to view and edit data in the browser |

## How data flows

- `prisma/schema.prisma`: tables for properties, their photos, owners and "List a Property" submissions.
- `src/lib/properties.ts`: reads published properties for the pages (cached for an hour, tag `listings`).
- `src/app/list-property/actions.ts`: saves form submissions with status `NEW`. Nothing is published automatically.
- To publish a property, set its `status` to `PUBLISHED` (for now in Prisma Studio). Pages pick it up within an hour.
