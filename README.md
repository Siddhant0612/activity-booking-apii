# Activity Booking API (Next.js App Router)

Simple Activity Booking API built with Next.js App Router, Prisma, JWT, and bcrypt.

## Features

- User registration & login (JWT)
- Activities CRUD
- Book activities (capacity & double-booking checks)
- `GET /api/bookings/me` returns logged-in user bookings

## Requirements

- Node 18+
- npm

## Quick setup (copy & paste)

1. Clone or create project folder and add files from this repo.
2. Copy `.env.example` to `.env` and update `JWT_SECRET` as a strong secret.
3. Install deps:

```bash
npm install
```
