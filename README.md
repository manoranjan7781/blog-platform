# BlogSphere

A full-stack blog platform built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). Users can register, login, create and manage blog posts, and engage through comments.

## Features

- **Authentication**: JWT-based auth with bcrypt password hashing
- **Blog Management**: Create, read, update, delete blog posts
- **Comments**: Add and delete comments on blog posts
- **Search & Filter**: Search by title, filter by author
- **Pagination**: Paginated blog listing
- **Modern UI**: Responsive design with Tailwind CSS, toast notifications, loading states

## Project Structure

```
blog-platform/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route pages
│   │   ├── context/        # Auth Context API
│   │   ├── services/       # Axios API layer
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/                 # Express backend
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, validation, errors
│   ├── config/             # Database config
│   ├── server.js
│   └── .env.example
│
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

## Local Setup

### 1. Clone and install dependencies

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure environment variables

**Server** — copy `.env.example` to `.env`:

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/blogsphere
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client** — copy `.env.example` to `.env`:

```bash
cd client
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

Ensure MongoDB is running locally, or use a MongoDB Atlas connection string in `MONGODB_URI`.

### 4. Run the application

**Terminal 1 — Backend:**

```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**

```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## API Endpoints

### Authentication

| Method | Endpoint            | Access  | Description      |
|--------|---------------------|---------|------------------|
| POST   | /api/auth/register  | Public  | Register user    |
| POST   | /api/auth/login     | Public  | Login user       |
| GET    | /api/auth/profile   | Private | Get user profile |

### Blogs

| Method | Endpoint                  | Access  | Description        |
|--------|---------------------------|---------|--------------------|
| GET    | /api/blogs                | Public  | Get all blogs      |
| GET    | /api/blogs/authors/list   | Public  | Get blog authors   |
| GET    | /api/blogs/:id            | Public  | Get single blog    |
| POST   | /api/blogs                | Private | Create blog        |
| PUT    | /api/blogs/:id            | Private | Update own blog    |
| DELETE | /api/blogs/:id            | Private | Delete own blog    |

**Query params for GET /api/blogs:** `page`, `limit`, `search`, `author`

### Comments

| Method | Endpoint                | Access  | Description          |
|--------|-------------------------|---------|----------------------|
| GET    | /api/comments/:blogId   | Public  | Get blog comments    |
| POST   | /api/comments/:blogId   | Private | Add comment          |
| DELETE | /api/comments/:id       | Private | Delete own comment   |

## Deployment Guide

### Frontend — Vercel

1. Push your code to GitHub.
2. Go to [vercel.com](https://vercel.com) and import the repository.
3. Set **Root Directory** to `client`.
4. Add environment variable:
   - `VITE_API_URL` = `https://your-backend.onrender.com/api`
5. Deploy. Vercel will use the included `vercel.json` for SPA routing.

### Backend — Render

1. Go to [render.com](https://render.com) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add environment variables:
   - `MONGODB_URI` — your MongoDB Atlas connection string
   - `JWT_SECRET` — a strong random secret
   - `JWT_EXPIRE` — `7d`
   - `CLIENT_URL` — your Vercel frontend URL (e.g. `https://blogsphere.vercel.app`)
   - `NODE_ENV` — `production`
5. Deploy the service.

### MongoDB — Atlas

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user and whitelist IP `0.0.0.0/0` (or specific IPs).
3. Copy the connection string and set it as `MONGODB_URI` on Render.

### Post-deployment checklist

- [ ] Update `CLIENT_URL` on Render with your Vercel URL
- [ ] Update `VITE_API_URL` on Vercel with your Render API URL
- [ ] Use a strong, unique `JWT_SECRET` in production
- [ ] Verify CORS allows your frontend domain

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Tailwind CSS        |
| Routing   | React Router DOM v6                 |
| State     | Context API                         |
| HTTP      | Axios                               |
| Backend   | Node.js, Express.js                 |
| Database  | MongoDB, Mongoose                   |
| Auth      | JWT, bcryptjs                       |
| Validation| express-validator                   |

## License

MIT
