# DecodeLabs — Project 3: Database Integration
**Batch 2026 | Full Stack Development**

## Setup & Run

```bash
# 1. Dependencies install karo
npm install

# 2. MongoDB locally start karo (alag terminal mein)
mongod

# 3. Server start karo
npm run dev
```

Server `http://localhost:3000` pe chalega.

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/students` | Sab students fetch karo |
| GET | `/api/students/:id` | Ek student by ID |
| POST | `/api/students` | Naya student add karo |
| PUT | `/api/students/:id` | Student update karo |
| DELETE | `/api/students/:id` | Student delete karo |

## Test with cURL

```bash
# Student add karo
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Rahul Sharma","email":"rahul@example.com","rollNumber":"CS001","course":"Full Stack Development","marks":85}'

# Sab students dekho
curl http://localhost:3000/api/students

# Update karo (apna ID dalo)
curl -X PUT http://localhost:3000/api/students/<ID> \
  -H "Content-Type: application/json" \
  -d '{"marks":90}'

# Delete karo
curl -X DELETE http://localhost:3000/api/students/<ID>
```

## Project Structure

```
decodelabs-project3/
├── models/
│   └── Student.js          # Mongoose Schema (Pillar 1: Blueprint)
├── controllers/
│   └── studentController.js # CRUD Logic (Pillar 3: Action)
├── routes/
│   └── studentRoutes.js    # API Routes
├── .env                    # Environment variables
├── server.js               # Entry point (Pillar 2: Bridge)
└── package.json
```

## 4 Pillars Covered (as per PDF)
- **Pillar 1 — Blueprint**: Mongoose schema with constraints (required, unique, min/max)
- **Pillar 2 — Bridge**: MongoDB connection via Mongoose ORM
- **Pillar 3 — Action**: Full CRUD mapped to RESTful HTTP methods
- **Pillar 4 — Shield**: Parameterized queries via Mongoose (SQL injection safe)
