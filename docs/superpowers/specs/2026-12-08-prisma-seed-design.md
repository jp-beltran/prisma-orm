# Prisma seed design

## Goal

Provide a small, repeatable set of mock users and questions for local development.

## Scope

- Update `prisma/seed.ts` with three distinct users and one question associated with each user.
- Use each user's unique email and stable question IDs with Prisma `upsert`, so repeated seed runs update the same records instead of duplicating them.
- Configure `prisma db seed` to execute `tsx prisma/seed.ts`.
- Do not delete existing database records, and do not run the seed as part of this change.

## Verification

- TypeScript compilation succeeds.
- Running the configured seed twice leaves the same three mock users and three mock questions, with valid user relations.
