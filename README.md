# StayScape 🏡

A full-stack vacation rental platform built with the MERN stack — inspired by Airbnb, with a completely original design and branding.

## Features

- 🔐 JWT Authentication (register, login, logout)
- 🏠 Property listings with CRUD (create, read, update, delete)
- 📸 Multi-image upload via Cloudinary
- ⭐ Reviews & ratings system
- ❤️ Wishlist / favorites
- 🔍 Search by name, location, country
- 🗂️ Filter by category, sort by price/rating/trending
- 📄 Pagination
- 🌙 Dark mode toggle
- 📱 Fully responsive (mobile-first)
- 🔔 Toast notifications

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router 6, Bootstrap 5, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Images | Multer + Cloudinary |
| Notifications | react-hot-toast |

## Project Structure

```
StayScape/
├── client/              # React frontend
│   └── src/
│       ├── components/  # Reusable UI components
│       ├── context/     # React Context (auth)
│       ├── pages/       # Route pages
│       └── services/    # Axios API calls
├── server/              # Express backend
│   ├── config/          # Cloudinary config
│   ├── controllers/     # Route handlers
│   ├── middleware/       # Auth middleware
│   ├── models/          # Mongoose schemas
│   └── routes/          # Express routers
└── package.json         # Root scripts
```

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd StayScape
npm run install:all
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, and Cloudinary keys
```

### 3. Run in Development

```bash
# From root directory — starts both client and server
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (protected) |

### Listings
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/listings` | Get all listings (with search/filter/pagination) |
| GET | `/api/listings/:id` | Get single listing |
| POST | `/api/listings` | Create listing (protected) |
| PUT | `/api/listings/:id` | Update listing (owner only) |
| DELETE | `/api/listings/:id` | Delete listing (owner only) |
| GET | `/api/listings/owner/my-listings` | Get current user's listings |

### Reviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/reviews/:listingId` | Add review (protected) |
| DELETE | `/api/reviews/:reviewId` | Delete own review (protected) |

### Wishlist
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wishlist` | Get user's wishlist (protected) |
| POST | `/api/wishlist/:listingId` | Add to wishlist (protected) |
| DELETE | `/api/wishlist/:listingId` | Remove from wishlist (protected) |

## Categories

Apartments · Villas · Cabins · Treehouses · Beach Houses · Farmhouses · Luxury Homes · Camping Sites

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## Production Build

```bash
cd client && npm run build
```

Then serve the `client/build` folder as static files from your Express server.
