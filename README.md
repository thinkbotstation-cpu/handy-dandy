# Handy & Dandy Repairs — Website

A single-page tradesman website for **Handy & Dandy Repairs**, built from a business card.

## Business Details

- **Business:** Handy & Dandy Repairs
- **Tagline:** Your go-to neighborhood handyman
- **Contact person:** Puspa
- **Phone:** 000 000 0000
- **Email:** something@gmail.com

## Services

Gardening · Tiles · Fencing · Landscaping · Gutter Cleaning · Water Blasting · Painting · And more

## What it is

A clean, modern single-page site (`index.html`) featuring:
- Hero section with CTA
- Services grid
- Why choose us section
- Contact section with enquiry form
- Responsive mobile layout with sticky nav

## Contact Form

The form collects: Name, Phone, Email, Service type, and Message.

On submit it:
1. Shows a "Thanks, we'll be in touch!" confirmation inline
2. Logs the enquiry to `localStorage` under the key `hd_enquiries` (array of objects)

No backend required — just open `index.html` in a browser.

## How to run

No build step needed. Just open in a browser:

```bash
open index.html
# or serve it statically:
npx serve .
```

## What's left to build

- **Email delivery** — send form submissions to the business email (Formspree, EmailJS, or a small backend)
- **SMS alerts** — text Puspa when a new enquiry comes in
- **Gallery / portfolio** — photo examples of past work
- **Pricing guide** — rough cost estimates per service
- **Google Maps embed** — show service area
- **Review / testimonials section** — pull from Google Business
- **Booking calendar** — let customers request a time slot
