# Handy & Dandy Repairs — v1.0.0

A client-ready demo website for a New Zealand handyman/repairs business. Built as a consulting pitch piece — single-page site with Express backend and admin dashboard.

## Features

- **Single-page site** (`index.html`) — hero, services grid, about section, service areas, contact form with toast notifications, mobile-responsive layout
- **Express backend** (`server.js`) — enquiry persistence to JSON, health endpoint, CORS support
- **Admin dashboard** (`admin.html`) — password-protected enquiry viewer with "Mark Contacted" tracking and auto-refresh

## How to run

```bash
npm install
node server.js
```

Open [http://localhost:8081](http://localhost:8081) to view the site.

## Admin dashboard

Open [http://localhost:8081/admin.html](http://localhost:8081/admin.html) and enter password: `handy2024`

The dashboard shows all enquiries submitted through the contact form. It auto-refreshes every 60 seconds.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Server status, uptime, enquiry count |
| `POST` | `/enquiries` | Submit a new enquiry (JSON body) |
| `GET` | `/enquiries?key=admin123` | List all enquiries (auth required) |

## Customisation

- **Business details** — update name, phone, email in `index.html` contact section
- **Services** — edit the services grid cards in `index.html`
- **Service areas** — edit the area tags in the Service Areas section
- **Photo** — replace `puspa.jpg` with the business owner's photo
- **Colours** — modify CSS custom properties in `:root` (navy/yellow scheme)
- **Admin password** — change `ADMIN_PASSWORD` in `admin.html` and `ADMIN_KEY` in `server.js`

## Tech stack

- Vanilla HTML/CSS/JS (no framework dependencies)
- Express.js backend
- JSON file storage (no database needed)
