# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** replace the tabbed site with one page built from real repositories.
**Architecture:** content in `src/data/content.ts`; sections rendered by `src/App.tsx`; styles in `src/index.css`.
**Tech Stack:** existing Vite, React, TypeScript; self-hosted fonts; `node --test`.
**Spec:** docs/superpowers/specs/2026-12-27-portfolio-redesign-design.md

## Global Constraints
- Every number is copied from that project's repository; unfinished work says so.
- Link only public repositories. One accent colour. Light and dark.

## Review Focus
- Phone width (360px): no sideways scrolling.
- Saved dark theme or system dark: applied on first load.
- Blocked localStorage: page still renders.
- Keyboard only: visible focus, skip link.
- Printing or no hover: all content visible without interaction.

### Task 1: Content
- [ ] Failing test `test/content.test.ts`: 5 featured; every featured has result and status; every repo link is in the public list.
- [ ] `src/data/content.ts`: `featured: Featured[]`, `more: Small[]`, `journey: Entry[]`, `links`.
- [ ] Test passes; commit.

### Task 2: Page
- [ ] `src/App.tsx`, `src/Figure.tsx`, `src/index.css`; delete old components and data.
- [ ] `npm test`, `npm run build`, `npm run lint` pass; check Review Focus in a browser; commit.
