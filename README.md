# Restaurant Reservation Backend (Week 03)

Node.js + Express backend for CN6035 Week 03 practical: Express setup + modular structure (routes/controllers/middleware) + Postman testing evidence.

## Run
```bash
npm install
node server.js
```

Server: `http://localhost:3000`

## Endpoints
- `GET /` → health check (**200 OK**)
- `GET /users` → sample users JSON (**200 OK**)

## Postman Evidence
Evidence files are in `evidence/postman/`:
- Screenshots for `GET /` and `GET /users` (**200 OK**)
- Screenshots showing tests **PASSED**
- Exported Postman collection JSON (v2.1)

## Structure
- `server.js`
- `routes/`, `controllers/`, `middleware/`