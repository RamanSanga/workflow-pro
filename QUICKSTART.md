# Quick Start

## Prerequisites

- Node.js v18+
- MongoDB running locally or a `MONGODB_URI` environment variable

## Setup

```bash
npm install
npm run seed
npm run dev
```

Open `http://localhost:3000`.

## Test Login

```text
Admin: admin@google.com / password123
Employee: khushi@google.com / password123
Employee 2: john@google.com / password123
```

## Useful Checks

```bash
curl http://localhost:3000/api/health

curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"khushi@google.com","password":"password123"}'
```

## Notes

Frontend and backend now run together in Next.js. The UI lives in `src/views` and `src/components`; the backend lives in `app/api` and `src/server`.
