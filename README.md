# CampusLink — Campus Placement Interface

A full-stack campus placement management platform connecting **students, recruiters, and placement administrators** through a centralized system.

CampusLink simplifies placement activities by providing job posting, applications, tracking, recruitment workflow management, and placement analytics.

---

# 🌐 Live Demo

Production URL:

https://campuslink-improved.onrender.com

> Deployed using Render Web Service + MongoDB Atlas.

---

# ✨ Features

| Feature                        | Description                                            |
| ------------------------------ | ------------------------------------------------------ |
| 🔐 Authentication              | Secure registration and login using JWT authentication |
| 👨‍🎓 Student Dashboard        | View jobs, apply, and track application progress       |
| 🏢 Recruiter Dashboard         | Create jobs, manage applicants, update rounds          |
| 👨‍💼 Placement Head Dashboard | Monitor placement analytics and student statistics     |
| 📢 Notifications               | Real-time application status notifications             |
| 📊 Application Tracking        | Track student progress through recruitment rounds      |
| ✅ Round Result System          | Recruiters can mark candidates as Pass/Fail            |
| 📈 Analytics Dashboard         | Live selected/rejected candidate statistics            |
| 🗑️ Job Management             | Recruiters can create and delete job postings          |
| 📰 News Updates                | Placement updates through dashboard ticker             |
| 🖼️ Landing Experience         | Background slideshow and modern UI components          |

---

# 📸 Screenshots

### Landing Page

![Landing](screenshots/landing.png)

### Student Dashboard

![Student](screenshots/student-dashboard.png)

### Recruiter Dashboard

![Recruiter](screenshots/recruiter-dashboard.png)

### Head Dashboard

![head](screenshots/head-dashboard.png)
---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript
* Responsive UI Design

## Backend

* Node.js
* Express.js
* JWT Authentication
* Multer File Handling

## Database

* MongoDB Atlas
* Mongoose ODM

## Deployment

* Render Web Service
* MongoDB Atlas

---

# 📁 Project Structure

```
CampusLink/

├── frontend/
│
│   ├── index.html
│   ├── student.html
│   ├── recruiter.html
│   ├── head.html
│   ├── styles.css
│   └── script.js
│

├── backend/
│
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Notification.js
│
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   └── notifications.js
│
│   ├── middleware/
│   │   └── auth.js
│
│   └── uploads/
│       └── Uploaded files directory
│
├── render.yaml
├── README.md
└── .gitignore
```

---

# 🚀 Running Locally

## Prerequisites

Install:

* Node.js v18+
* MongoDB Atlas account

Check Node:

```bash
node --version
```

---

# Backend Setup

Navigate:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

---

## Environment Configuration

Create `.env`:

```bash
cp .env.example .env
```

Update:

```
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secure_random_secret
```

---

# Start Backend

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Expected:

```
✅ MongoDB connected
🚀 CampusLink running at http://localhost:5000
```

---

# Open Application

Visit:

```
http://localhost:5000
```

The Express server serves both:

* Backend APIs
* Frontend files

---

# 🚀 Deployment

## Architecture

```
User Browser
       |
       |
Render Web Service
       |
       |
Express + Node.js
       |
       |
--------------------
|                  |
Frontend          API
HTML/CSS/JS       Routes
       |
       |
MongoDB Atlas
```

---

# Render Configuration

Build Command:

```bash
cd backend && npm install
```

Start Command:

```bash
cd backend && npm start
```

Environment Variables:

```
PORT=5000

MONGO_URI=your_mongodb_atlas_uri

JWT_SECRET=your_secret_key
```

---

# API Documentation

## Authentication

| Method | Endpoint             | Description    |
| ------ | -------------------- | -------------- |
| POST   | `/api/auth/register` | Register user  |
| POST   | `/api/auth/login`    | Login user     |
| GET    | `/api/auth/me`       | Get profile    |
| PATCH  | `/api/auth/me`       | Update profile |

---

## Jobs

| Method | Endpoint        | Description     |
| ------ | --------------- | --------------- |
| GET    | `/api/jobs`     | Get all jobs    |
| GET    | `/api/jobs/:id` | Get job details |
| POST   | `/api/jobs`     | Create job      |
| PATCH  | `/api/jobs/:id` | Update job      |
| DELETE | `/api/jobs/:id` | Delete job      |

---

## Applications

| Method | Endpoint                             | Description         |
| ------ | ------------------------------------ | ------------------- |
| GET    | `/api/applications`                  | View applications   |
| POST   | `/api/applications`                  | Apply for job       |
| PATCH  | `/api/applications/:id/status`       | Update status       |
| PATCH  | `/api/applications/:id/round-result` | Update round result |

---

## Notifications

| Method | Endpoint                      | Description       |
| ------ | ----------------------------- | ----------------- |
| GET    | `/api/notifications`          | Get notifications |
| PATCH  | `/api/notifications/read-all` | Mark all read     |
| PATCH  | `/api/notifications/:id/read` | Mark one read     |

---

# 🔄 Recruitment Workflow

## Recruiter Flow

1. Recruiter creates job posting
2. Students apply
3. Recruiter reviews applications
4. Candidates move through rounds
5. Pass/Fail decisions update automatically

---

## Student Flow

1. Register account
2. Browse jobs
3. Apply
4. Track application progress
5. Receive notifications

---

## Placement Head Flow

1. Monitor students
2. View selected/rejected counts
3. Track placement analytics

---

# ✅ Testing Report

| Feature             | Status                             |
| ------------------- | ---------------------------------- |
| Landing Page        | ✅ Working                          |
| Registration        | ✅ Working                          |
| Login               | ✅ Working                          |
| MongoDB Connection  | ✅ Working                          |
| Job Listing         | ✅ Working                          |
| Job Application     | ✅ Working                          |
| Recruiter Workflow  | ✅ Working                          |
| Placement Analytics | ✅ Working                          |
| Render Deployment   | ✅ Working                          |
| Job Image Upload    | ⚠️ Needs cloud storage improvement |

---

# ⚠️ Known Issues

## Job Image Upload

Image upload works in local development but requires external cloud storage for production environments.

Recommended improvements:

* Cloudinary
* AWS S3
* Firebase Storage

Current placement workflow remains functional.

---

# 🔒 Security Notes

* `.env` files are excluded from GitHub
* Database credentials are stored using environment variables
* JWT secrets should be changed for production use

---

# Future Improvements

* Cloud file storage integration
* Email notifications
* Advanced analytics dashboard
* Resume AI screening
* Role-based admin permissions
* Mobile application

---

# Quick Commands

## Install

```bash
cd backend
npm install
```

## Run

```bash
npm start
```

## Development

```bash
npm run dev
```

---

# Author

CampusLink Development Team

Built as a full-stack campus placement management platform.
