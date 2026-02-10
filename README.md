# Calendar Booking Backend Service

This project is a backend service that allows users to schedule meetings while preventing overlapping time slots.  
It is built as part of the **Kraftshala Intern Backend Developer Assignment**.

---

## Tech Stack

- Node.js
- JavaScript
- Express.js
- Sequelize ORM
- SQLite (SQL database)

---

## Features

### User Management
- Create User (`POST /users`)
- Get User by ID (`GET /users/:id`)

### Meeting Management
- Create Meeting (`POST /meetings`)
- List Meetings (`GET /meetings`)
  - Filter by userId
  - Filter by date range
- Get Meeting by ID (`GET /meetings/:id`)
- Update Meeting (`PUT /meetings/:id`)
- Delete Meeting (`DELETE /meetings/:id`)

---

## Business Rules

- The system does not allow overlapping meetings.
- A conflict exists if:
  - `existing.startTime < new.endTime`
  - AND `existing.endTime > new.startTime`
- If a conflict is detected, the API returns:
  - **400 Bad Request**
  - Message: `Time slot already booked`

---

## Validation & Error Handling

- Required fields are validated
- `startTime` must be before `endTime`
- Proper HTTP status codes are used:
  - 201 – Create success
  - 200 – Fetch / Update success
  - 204 – Delete success
  - 400 – Validation / business rule error
  - 404 – Resource not found

---

## Project Structure

```

src/
modules/
user/
index/
interface/
dto/
model/
service/
routes/
meeting/
index/
interface/
dto/
model/
service/
routes/
middlewares/
config/
utils/
app.js
server.js

````

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd kraftshala-calendar
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=3000
DB_STORAGE=database.sqlite
```

### 4. Start the server

```bash
npm run dev
```

---

## API Examples

### Create User

**POST /users**

```json
{
  "name": "Navi",
  "email": "navi@gmail.com"
}
```

### Create Meeting

**POST /meetings**

```json
{
  "userId": 1,
  "title": "Interview",
  "startTime": "2026-02-10T10:00:00.000Z",
  "endTime": "2026-02-10T10:30:00.000Z"
}
```

### Overlapping Meeting (Rejected)

**Response**

```json
{
  "message": "Time slot already booked"
}
```

---

## Testing

* All APIs were tested using Postman
* Conflict prevention was tested for both create and update meeting flows

---

## Notes

* SQLite is used for simplicity in local development
* Sequelize ORM allows easy migration to PostgreSQL or MySQL if needed
* The project follows clean modular architecture:

```
routes → controller → service → model
```

---