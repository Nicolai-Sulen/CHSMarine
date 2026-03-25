# CHS Marine (MERN)

Dette er en komplett MERN-implementasjon inspirert av https://chsmarine.no, designet "bedre" med moderne arkitektur.

## Struktur

- `backend/`: Express + MongoDB API
- `frontend/`: React + Vite UI

## Kjøre prosjektet

1. Åpne terminal i denne mappen.
2. `cd backend && npm install`
3. Lag `.env` basert på `.env.example`, sett `MONGO_URI` og `PORT`.
4. `npm run dev` (starter backend med nodemon)
5. I ny terminal: `cd frontend && npm install`
6. `npm run dev` (starter React på http://localhost:5173)

## Deploy

- Backend: Heroku, Render, Vercel (serverless), eller Docker
- Frontend: Netlify eller Vercel
