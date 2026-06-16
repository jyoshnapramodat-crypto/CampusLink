# CampusLink — Campus Placement Interface
### Complete Setup Guide & Run Commands

---

## What's New in This Version

| Feature | Description |
|---|---|
| 🖼️ **Background Slideshow** | Company office photos fade in/out on the landing page |
| 📰 **News Ticker** | Scrolling placement updates on landing + all dashboards after login |
| 🔗 **Anchor Navigation** | All sidebar links use `href="#page"` — no scroll-based navigation |
| 🔄 **Round Result Buttons** | Recruiter can click **Pass** or **Fail** per round; student sees it instantly |
| 📊 **Live Accept/Reject Counts** | Head dashboard topbar always shows current selected/rejected totals |
| 🗑️ **Delete Job** | Recruiter can delete their own job postings |
| ♻️ **Auto-Refresh Head** | Head analytics refresh every 10 seconds automatically |

---

## Project Structure

```
campuslink/
├── frontend/
│   ├── index.html        ← Landing page (slideshow + ticker + anchor nav)
│   ├── student.html      ← Student dashboard (ticker + round progress view)
│   ├── recruiter.html    ← Recruiter dashboard (ticker + round result buttons)
│   ├── head.html         ← Head dashboard (live counters + auto-refresh)
│   ├── styles.css        ← All styles (includes new components)
│   └── script.js         ← All JS logic
│
└── backend/
    ├── server.js
    ├── package.json
    ├── .env.example      ← Copy to .env and fill in
    ├── models/
    │   ├── User.js
    │   ├── Job.js
    │   ├── Application.js
    │   └── Notification.js
    ├── routes/
    │   ├── auth.js
    │   ├── jobs.js
    │   ├── applications.js
    │   └── notifications.js
    ├── middleware/
    │   └── auth.js
    └── uploads/          ← Resume files saved here (auto-created)
```

---

## OPTION A — Run Frontend Only (No Backend, Uses localStorage)

> The frontend works completely standalone with localStorage.
> This is the quickest way to try it out.

### Step 1 — Open in browser

Just open `frontend/index.html` directly in your browser, **OR** use a simple local server:

```bash
# Option 1: Python (built-in, no install needed)
cd frontend
python3 -m http.server 3000
# Visit: http://localhost:3000

# Option 2: Node live-server
npx live-server frontend --port=3000
# Visit: http://localhost:3000

# Option 3: VS Code
# Install "Live Server" extension → Right-click index.html → Open with Live Server
```

That's it. Register, login, and use all features. Data saves to browser localStorage.

---

## OPTION B — Run With Real Backend (MongoDB + Express)

### Prerequisites

Install these before starting:

```bash
# 1. Node.js v18 or higher
# Download from: https://nodejs.org
node --version   # Should show v18+

# 2. MongoDB Atlas (free cloud database)
# Sign up at: https://cloud.mongodb.com
# Create a free M0 cluster → Connect → Get connection string
```

---

### Step 1 — Set up MongoDB Atlas

1. Go to https://cloud.mongodb.com → Sign Up (free)
2. Create a new project → Build a Database → Free tier (M0)
3. Choose a region close to you → Create
4. Create a database user: username + password (save these)
5. Network Access → Add IP Address → Allow from anywhere (`0.0.0.0/0`)
6. Click **Connect** → **Connect your application** → Copy the connection string
   - It looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`

---

### Step 2 — Configure environment

```bash
cd campuslink/backend

# Copy the example env file
cp .env.example .env
```

Open `.env` and fill in your values:

```
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/campuslink?retryWrites=true&w=majority
JWT_SECRET=any_long_random_string_you_make_up_here_123!@#
```

> ⚠️ Replace `YOUR_USERNAME` and `YOUR_PASSWORD` with the database user credentials from Step 1.

---

### Step 3 — Install dependencies

```bash
cd campuslink/backend
npm install
```

This installs: express, mongoose, bcryptjs, jsonwebtoken, cors, dotenv, multer, nodemon.

---

### Step 4 — Start the backend server

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# OR Production mode
npm start
```

You should see:
```
✅  MongoDB connected
🚀  CampusLink running at http://localhost:5000
```

---

### Step 5 — Open the app

The backend also serves the frontend files.

```
http://localhost:5000
```

Or open `frontend/index.html` directly — it still works with localStorage.

---

## API Endpoints Reference

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/auth/register` | Register new user | No |
| `POST` | `/api/auth/login` | Login → returns JWT token | No |
| `POST` | `/api/auth/reset-password` | Reset password | No |
| `GET`  | `/api/auth/me` | Get current user profile | Yes |
| `PATCH`| `/api/auth/me` | Update profile | Yes |
| `GET`  | `/api/auth/students` | List all students | Yes (head only) |
| `GET`  | `/api/jobs` | List all jobs | No |
| `GET`  | `/api/jobs/:id` | Get single job | No |
| `POST` | `/api/jobs` | Post new job | Yes (recruiter) |
| `PATCH`| `/api/jobs/:id` | Update job | Yes (recruiter/head) |
| `DELETE`| `/api/jobs/:id` | Delete job | Yes (recruiter/head) |
| `GET`  | `/api/applications` | List applications (role-filtered) | Yes |
| `POST` | `/api/applications` | Apply to job | Yes (student) |
| `PATCH`| `/api/applications/:id/status` | Update status | Yes (recruiter) |
| `PATCH`| `/api/applications/:id/round-result` | Mark round pass/fail | Yes (recruiter) |
| `GET`  | `/api/applications/analytics/summary` | Get counts summary | Yes (head) |
| `GET`  | `/api/notifications` | Get user notifications | Yes |
| `PATCH`| `/api/notifications/read-all` | Mark all notifications read | Yes |
| `PATCH`| `/api/notifications/:id/read` | Mark one notification read | Yes |

---

## How the Round Result System Works

### Recruiter side:
1. A student applies → status is **Applied**
2. Recruiter clicks **"Start Review →"** → status becomes **In Progress**
3. For each round, recruiter sees the current round name and two buttons:
   - **✓ Pass** — student moves to next round
   - **✗ Fail** — student is rejected, application closed
4. When student passes the **final round** → automatically marked **Selected ✅**

### Student side:
- In the Applications page, each application shows a **Round Progress** bar
- Green dots = rounds passed, red dots = failed, highlighted dot = current round
- Notifications are sent automatically at each round result

### Head side:
- The topbar always shows live **Selected** and **Rejected** counts
- The analytics panel refreshes every 10 seconds automatically
- The Students table shows per-student accepted/rejected counts

---

## Deploying Online (Optional — Free)

| Service | What for | Cost |
|---------|----------|------|
| **Railway.app** | Node.js backend | Free tier |
| **Render.com** | Node.js backend | Free tier |
| **MongoDB Atlas** | Database | Free M0 |
| **Netlify / Vercel** | Frontend HTML files | Free |

### Deploy to Railway:
```bash
# 1. Push backend folder to GitHub
# 2. Go to railway.app → New Project → Deploy from GitHub
# 3. Select your repo
# 4. Go to Variables tab → Add:
#    PORT=5000
#    MONGO_URI=your_atlas_uri
#    JWT_SECRET=your_secret
# 5. Railway auto-deploys — copy your URL (e.g. campuslink.up.railway.app)
# 6. Done! Share that URL with everyone.
```

---

## Common Issues

**"Cannot find module" error:**
```bash
cd campuslink/backend
npm install
```

**MongoDB connection failed:**
- Check your `.env` file has the correct MONGO_URI
- Make sure your Atlas cluster has network access set to `0.0.0.0/0`
- Check the username/password in the connection string

**Port already in use:**
```bash
# Change PORT in .env to 5001 or any free port
PORT=5001
```

**Frontend shows blank page:**
- Make sure you're using a local server (not opening HTML files directly via `file://`)
- Use `python3 -m http.server 3000` or VS Code Live Server

---

## Quick Start (TL;DR)

```bash
# Frontend only (no backend needed):
cd campuslink/frontend
python3 -m http.server 3000
# Open http://localhost:3000

# With backend:
cd campuslink/backend
cp .env.example .env          # Fill in MONGO_URI and JWT_SECRET
npm install
npm run dev
# Open http://localhost:5000
```
