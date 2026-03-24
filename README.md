# Handy & Dandy Repairs — v1.1.0

A client-ready demo website for a New Zealand handyman/repairs business. Built as a consulting pitch piece — single-page site with Express backend and admin dashboard.

## Features

- **Single-page site** (`index.html`) — hero, services grid, about section, service areas, contact form with inline validation & toast notifications, mobile-responsive layout, floating Call Now CTA
- **Express backend** (`server.js`) — enquiry persistence to JSON, health endpoint, CORS support, status workflow
- **Admin dashboard** (`admin.html`) — password-protected enquiry viewer with status management (new/contacted/booked/completed/archived), filter tabs, and auto-refresh

## How to run

```bash
npm install
node server.js
```

Open [http://localhost:8081](http://localhost:8081) to view the site.

### Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `8081` | Server port |
| `ADMIN_KEY` | `admin123` | Key for admin API access. **Set this in production.** |

## Admin dashboard

Open [http://localhost:8081/admin.html](http://localhost:8081/admin.html) and enter your `ADMIN_KEY` value.

The dashboard shows all enquiries submitted through the contact form. You can update each enquiry's status (new → contacted → booked → completed → archived). It auto-refreshes every 60 seconds.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Server status, uptime, enquiry count |
| `POST` | `/enquiries` | Submit a new enquiry (JSON body) |
| `GET` | `/enquiries?key=KEY` | List all enquiries (auth required) |
| `PATCH` | `/enquiries/:id?key=KEY` | Update enquiry status (auth required) |
| `DELETE` | `/enquiries/:id?key=KEY` | Delete an enquiry (auth required) |

## Customisation

- **Business details** — update name, phone, email in `index.html` contact section
- **Services** — edit the services grid cards in `index.html`
- **Service areas** — edit the area tags in the Service Areas section
- **Photo** — replace `puspa.jpg` with the business owner's photo
- **Colours** — modify CSS custom properties in `:root` (navy/yellow scheme)
- **Call Now button** — update the `tel:` href in the `.call-now-fab` link in `index.html`
- **Admin key** — set `ADMIN_KEY` env var (defaults to `admin123` with a startup warning)

## Tech stack

- Vanilla HTML/CSS/JS (no framework dependencies)
- Express.js backend
- JSON file storage (no database needed)
