# Klipp. — Project Specs

## What the app does
Klipp. is Sweden's leading hair directory — a community platform that lets customers discover Stockholm salons and stylists, book appointments, chat with salons, and use an AI stylist-matcher. Salon owners can claim listings and buy promotion slots.

## Who uses it
1. **Customers** — discover, book, chat, and ask the AI for recommendations
2. **Barbers / Stylists** — get discovered and rated
3. **Salon owners** — manage listings, subscriptions, and promotions

## Tech stack
- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS + CSS custom properties (design token approach)
- **Animations:** GSAP 3 + ScrollTrigger (client-side, async imported)
- **Fonts:** Playfair Display (serif) + DM Sans (sans) via next/font/google
- **Backend:** Supabase (Auth, Postgres, Storage) — future integration
- **Deployment:** Vercel

## Pages
| Route | Description |
|---|---|
| `/` | Homepage — hero, salon grid, AI CTA, stylists, community preview, footer |
| `/salonger` | Searchable salon listing with area filter |
| `/salonger/[id]` | Salon detail with booking modal |
| `/frisorer` | Stylist listing |
| `/ai` | AI style-advisor chat interface |
| `/community` | Community posts with tag filter and compose modal |
| `/bokningar` | Customer booking history with cancel |
| `/meddelanden` | Message thread list |
| `/foretag` | Salon owner business panel |
| `not-found` | 404 page with hair pun |

## Design system
- **Palette:** Dark espresso (#0e0c0a base) with warm gold accent (#c9a84c)
- **Typography:** Playfair Display (headings, italic gold emphasis) + DM Sans (body)
- **Language:** Swedish throughout
- **Animations:** GSAP entrance timelines (hero), ScrollTrigger stagger (cards), continuous ambient orb/star animations

## Done when
- All pages render without TypeScript/build errors
- GSAP animations fire on page load and scroll
- Navigation works between all pages
- Responsive on mobile (min 375px)
