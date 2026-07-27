#  Smart SMS Sending System

A full-stack web app that lets faculty upload an Excel sheet of students (marks, attendance, or greetings) and automatically send personalized SMS/WhatsApp messages to parents/students through a configurable SMS gateway — with smart auto-detection of sheet type and live delivery status tracking.

##  Features

- **Faculty login/registration** — simple email/password auth for faculty members
- **Smart Excel parsing** — automatically locates the header row and detects columns (name, register number, phone, marks/attendance/greetings, remarks) even in messy or irregularly formatted sheets
- **Auto template detection** — infers whether a sheet is a **Marks**, **Attendance**, or **Greeting/Wishes** report based on column headers, and builds an appropriate message for each
- **Downloadable templates** — ready-made Excel templates for Attendance, Marks, and Wishes so faculty format data correctly
- **Bulk SMS/WhatsApp sending** — sends messages sequentially with randomized delay to any HTTP SMS gateway (supports both GET-with-placeholders and POST payload styles)
- **Live status tracking** — frontend polls send status in real time (Pending / Sent / Failed) with filtering
- **Phone number normalization** — cleans and standardizes phone numbers (strips symbols, handles leading zeros, preserves country codes)

##  Tech Stack

**Frontend**
- React 19 + Vite
- Axios
- Lucide React (icons)

**Backend**
- Node.js + Express
- Multer (Excel file uploads)
- xlsx (Excel parsing/generation)
- Axios (relaying messages to the SMS gateway)

##  Project Structure

```
sms-app/
├── backend/
│   ├── controllers/
│   │   ├── authController.js     # faculty register/login
│   │   └── smsController.js      # Excel parsing, message building, SMS sending, status
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── smsRoutes.js
│   ├── uploads/                  # temporary storage for uploaded Excel files
│   ├── generate_template.js       # scripts to (re)generate the Excel templates
│   ├── generate_templates.js
│   └── server.js                  # Express app entry point (also serves the built frontend)
└── frontend/
    ├── public/                    # downloadable Excel templates (Attendance, Marks, Wishes)
    └── src/
        ├── App.jsx                # main dashboard: upload, preview, send, track status
        ├── Auth.jsx               # login/register screen
        └── main.jsx
```

##  Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Access to an SMS/WhatsApp HTTP gateway (e.g. a local gateway app exposing a `/send` endpoint)

### Installation

```bash
git clone <your-repo-url>
cd sms-app

cd backend && npm install
cd ../frontend && npm install
```

### Running Locally

```bash
# Terminal 1 — backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — frontend (Vite dev server)
cd frontend
npm run dev
```

### Build for Production

```bash
cd frontend
npm run build
```

The Express backend (`backend/server.js`) serves the built frontend from `frontend/dist` and handles client-side routing, so in production you only need to run the backend:

```bash
cd backend
npm start
```

##  API Overview

| Route | Description |
|---|---|
| `POST /api/auth/register` | Register a faculty account (name, email, password, department) |
| `POST /api/auth/login` | Faculty login |
| `POST /api/upload` | Upload an Excel sheet; parses and returns mapped student data |
| `POST /api/send` | Start sending SMS to all pending/failed entries via the given `gatewayUrl` |
| `GET /api/status` | Poll current send status for all entries |

### How the gateway URL works

`sendSms` accepts a `gatewayUrl` in the request body:
- If the URL contains `{phone}` or `{message}` placeholders, a **GET** request is sent with those values URL-encoded in place.
- Otherwise, a **POST** request is sent with a payload containing common field name variants (`phone`, `to`, `number`, `phoneNumber`, `message`, `text`, `msg`) to maximize compatibility with different gateway apps.

##  Security Notes

This project currently stores faculty credentials in **plain text** (a local JSON file on the backend host) and does not hash passwords or issue auth tokens. Before deploying this beyond local/trusted use:
- Hash passwords (e.g. bcrypt) instead of storing them in plain text
- Add proper session/JWT-based authentication and protect the SMS routes with it
- Move credential storage to a real database
- Add `backend/uploads/`, `faculty.json`, and any generated credential files to `.gitignore` so they are never committed
