# Ali Hassan Portfolio - Full Stack Application

A premium, fully dynamic portfolio web application with an admin panel, built with React (Vite), Tailwind CSS, Framer Motion, Node.js (Express), and Supabase.

## Features

- **Public Site**: Hero, About, Projects, Services, Testimonials, Contact
- **Admin Panel**: Secure login, Dashboard, Profile/Projects/Services/Testimonials CRUD
- **Premium UI**: Dark theme with orange/yellow accent, glassmorphism, Framer Motion animations
- **Supabase Backend**: PostgreSQL database, Auth, Storage for images
- **Vercel Deployment**: Both frontend and backend ready for Vercel

## Folder Structure

```
Rauf1/
├── backend/          # Node.js + Express API
│   ├── api/
│   │   └── index.js       # Vercel serverless entry
│   ├── config/
│   │   └── supabase.js    # Supabase service-role client
│   ├── controllers/       # Business logic
│   ├── middleware/        # Auth & upload middleware
│   ├── routes/            # API routes
│   ├── .env.example       # Environment template
│   └── vercel.json        # Vercel config
├── frontend/         # React + Vite
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Public pages
│   │   ├── admin/         # Admin panel components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/           # Utilities
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── vercel.json        # Vercel SPA config
├── supabase/
│   └── schema.sql         # Database schema
└── README.md
```

## Setup Instructions

### 1. Supabase Setup

1. Go to your Supabase project dashboard: `https://srtifkjtgiloagsllqwj.supabase.co`
2. Open the **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Storage** → Create a new bucket called `portfolio-images`
4. In bucket settings, set it to **Public**
5. Go to **Authentication** → **Users** → Invite yourself as an admin user

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` with:

```env
SUPABASE_URL=https://srtifkjtgiloagsllqwj.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNjI3MDUsImV4cCI6MjA5MjYzODcwNX0.9knqrpm8Y_noQgr4DVwMo5ewF81Wl9vVhyZMAaQmvUI
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzA2MjcwNSwiZXhwIjoyMDkyNjM4NzA1fQ.9eqZpkg1YvkFFMVHMu-9XlYwB5JpagyuMYWZJNq2Z1I
JWT_SECRET=your-super-secret-jwt-key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

Run locally:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/` with:

```env
VITE_SUPABASE_URL=https://srtifkjtgiloagsllqwj.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNjI3MDUsImV4cCI6MjA5MjYzODcwNX0.9knqrpm8Y_noQgr4DVwMo5ewF81Wl9vVhyZMAaQmvUI
VITE_API_URL=http://localhost:5000
```

Run locally:

```bash
npm run dev
```

## Deployment on Vercel

### Backend Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. In the `backend/` directory, run:
   ```bash
   vercel --prod
   ```
3. Set environment variables in Vercel dashboard:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `JWT_SECRET`
   - `FRONTEND_URL` (your frontend Vercel URL)

### Frontend Deployment

1. In the `frontend/` directory, run:
   ```bash
   vercel --prod
   ```
2. Set environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL` (your backend Vercel URL)

## API Endpoints

| Method | Endpoint                | Description        | Auth |
| ------ | ----------------------- | ------------------ | ---- |
| GET    | `/api/health`           | Health check       | No   |
| POST   | `/api/auth/login`       | Admin login        | No   |
| GET    | `/api/profile`          | Get profile        | No   |
| PUT    | `/api/profile`          | Update profile     | Yes  |
| GET    | `/api/projects`         | List projects      | No   |
| POST   | `/api/projects`         | Create project     | Yes  |
| PUT    | `/api/projects/:id`     | Update project     | Yes  |
| DELETE | `/api/projects/:id`     | Delete project     | Yes  |
| GET    | `/api/services`         | List services      | No   |
| POST   | `/api/services`         | Create service     | Yes  |
| PUT    | `/api/services/:id`     | Update service     | Yes  |
| DELETE | `/api/services/:id`     | Delete service     | Yes  |
| GET    | `/api/testimonials`     | List testimonials  | No   |
| POST   | `/api/testimonials`     | Create testimonial | Yes  |
| PUT    | `/api/testimonials/:id` | Update testimonial | Yes  |
| DELETE | `/api/testimonials/:id` | Delete testimonial | Yes  |

## Security Notes

- Service Role Key is ONLY used in the backend
- Frontend uses Anon Key for auth and public data
- Admin routes are protected by Supabase JWT verification
- Image uploads are validated (5MB max, images only)

## License

MIT
