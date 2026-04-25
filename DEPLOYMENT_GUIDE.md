# Supabase Setup & Vercel Deployment Guide

---

## PART 1: SUPABASE SETUP (Do This First)

### Step 1: Open Supabase SQL Editor

1. Go to https://supabase.com/dashboard
2. Sign in and select your project: `srtifkjtgiloagsllqwj`
3. In the left sidebar, click **SQL Editor**
4. Click **New Query**
5. Copy the entire contents of `supabase/schema.sql` from this project
6. Paste it into the SQL Editor
7. Click **Run** (green button)

### Step 2: Create Storage Bucket

1. In the left sidebar, click **Storage**
2. Click **New Bucket**
3. Name it exactly: `portfolio-images`
4. Turn ON **Public bucket** toggle
5. Click **Save**

### Step 3: Create Admin User

1. In the left sidebar, click **Authentication**
2. Click **Users** tab
3. Click **Add User** → **Create New User**
4. Enter your admin email (e.g., `admin@alihassan.dev`)
5. Enter a strong password
6. Click **Create User**
7. **Important**: Confirm the user's email by clicking the 3 dots next to the user → **Confirm email**

---

## PART 2: LOCAL TESTING (Optional but Recommended)

### Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at: http://localhost:5000

### Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

---

## PART 3: DEPLOY BACKEND TO VERCEL

### Step 1: Install Vercel CLI

```bash
npm i -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the browser prompt to authenticate.

### Step 3: Deploy Backend

```bash
cd backend
vercel --prod
```

When prompted:

- Set up and deploy? **Y**
- Link to existing project? **N** (create new)
- Project name: `ali-hassan-portfolio-api`
- Directory: `.` (press Enter)

### Step 4: Add Environment Variables to Backend

1. Go to https://vercel.com/dashboard
2. Click your backend project (`ali-hassan-portfolio-api`)
3. Click **Settings** tab → **Environment Variables**
4. Add these one by one:

| Key                         | Value                                                                                                                                                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SUPABASE_URL`              | `https://srtifkjtgiloagsllqwj.supabase.co`                                                                                                                                                                                    |
| `SUPABASE_ANON_KEY`         | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNjI3MDUsImV4cCI6MjA5MjYzODcwNX0.9knqrpm8Y_noQgr4DVwMo5ewF81Wl9vVhyZMAaQmvUI`            |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzA2MjcwNSwiZXhwIjoyMDkyNjM4NzA1fQ.9eqZpkg1YvkFFMVHMu-9XlYwB5JpagyuMYWZJNq2Z1I` |
| `JWT_SECRET`                | `your-super-secret-jwt-key-change-this`                                                                                                                                                                                       |
| `FRONTEND_URL`              | `https://your-frontend-vercel-url.vercel.app` (update after frontend deploy)                                                                                                                                                  |

5. Click **Save**
6. Redeploy: Go to **Deployments** → Click the 3 dots on latest → **Redeploy**

---

## PART 4: DEPLOY FRONTEND TO VERCEL

### Step 1: Deploy Frontend

```bash
cd frontend
vercel --prod
```

When prompted:

- Set up and deploy? **Y**
- Link to existing project? **N** (create new)
- Project name: `ali-hassan-portfolio`
- Directory: `.` (press Enter)

### Step 2: Add Environment Variables to Frontend

1. Go to https://vercel.com/dashboard
2. Click your frontend project (`ali-hassan-portfolio`)
3. Click **Settings** tab → **Environment Variables**
4. Add these one by one:

| Key                      | Value                                                                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `VITE_SUPABASE_URL`      | `https://srtifkjtgiloagsllqwj.supabase.co`                                                                                                                                                                         |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNjI3MDUsImV4cCI6MjA5MjYzODcwNX0.9knqrpm8Y_noQgr4DVwMo5ewF81Wl9vVhyZMAaQmvUI` |
| `VITE_API_URL`           | `https://your-backend-vercel-url.vercel.app` (copy from your backend deployment URL)                                                                                                                               |

5. Click **Save**
6. Redeploy: Go to **Deployments** → Click the 3 dots on latest → **Redeploy**

---

## PART 5: FINAL UPDATE (Connect Frontend to Backend)

1. Copy your **backend Vercel URL** (e.g., `https://ali-hassan-portfolio-api.vercel.app`)
2. Go to your **backend project** on Vercel → Settings → Environment Variables
3. Update `FRONTEND_URL` with your frontend URL
4. Redeploy the backend

---

## DONE! Access Your App

- **Public Site**: `https://your-frontend-url.vercel.app`
- **Admin Panel**: `https://your-frontend-url.vercel.app/admin/login`
- **API Health Check**: `https://your-backend-url.vercel.app/api/health`

Login with the email/password you created in Supabase Step 3.
