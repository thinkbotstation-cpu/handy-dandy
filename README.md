# Handy & Dandy Repairs — v1.1.0

A client-ready website for a New Zealand handyman/repairs sole-trader. Single-page site with Express backend and admin dashboard for managing enquiries.

## Features

- **Single-page site** (`index.html`) — hero, services grid, about section, service areas, contact form with toast notifications, mobile-responsive layout
- **Express backend** (`server.js`) — enquiry persistence to JSON, status progression, health endpoint, CORS support
- **Admin dashboard** (`admin.html`) — password-protected enquiry management with status progression, filtering, stats, print-to-job-sheet, auto-refresh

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
| `ADMIN_KEY` | `admin123` | Admin API key (change this in production!) |

Example:

```bash
ADMIN_KEY=my-secret-key node server.js
```

## Admin dashboard

1. Open [http://localhost:8081/admin.html](http://localhost:8081/admin.html)
2. Enter the admin key (default: `admin123`)
3. Manage enquiries: view, update status, archive, delete, or print as job sheets

### Status progression

Each enquiry moves through: **New** → **Contacted** → **Booked** → **Completed**, with an option to **Archive** at any stage.

## API endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/health` | No | Server status, uptime, enquiry count |
| `POST` | `/enquiries` | No | Submit a new enquiry (JSON body) |
| `GET` | `/enquiries?key=KEY` | Yes | List all enquiries |
| `PATCH` | `/enquiries/:id?key=KEY` | Yes | Update enquiry status |
| `DELETE` | `/enquiries/:id?key=KEY` | Yes | Delete an enquiry |

## Deployment

1. Set the `ADMIN_KEY` environment variable to a strong, unique key
2. Run with a process manager like pm2: `ADMIN_KEY=your-key pm2 start server.js --name handy-dandy`
3. Put behind a reverse proxy (nginx/Caddy) with HTTPS for production use

## Customisation

- **Business details** — update name, phone, email in `index.html`
- **Services** — edit the services grid cards in `index.html`
- **Photo** — replace `puspa.jpg` with the business owner's photo
- **Colours** — modify CSS custom properties in `:root` (navy/yellow scheme)

## Tech stack

- Vanilla HTML/CSS/JS (no framework dependencies)
- Express.js backend
- JSON file storage (no database needed)
