# Synapse

A secure, beautiful notes application — your second brain in the cloud.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        VERCEL EDGE NETWORK                       │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                   Frontend (Static)                      │   │
│  │                    React + Vite                          │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS + CORS
                              │ JWT in Authorization Header
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        RENDER (Web Service)                      │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Backend (Express)                     │   │
│  │                   Node.js + Mongoose                     │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Mongoose
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        MONGODB ATLAS                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                      Database                            │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

### Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18, Vite, Tailwind CSS v4, React Router v7 |
| **Backend** | Node.js 18+, Express 4, Mongoose 8 |
| **Database** | MongoDB Atlas |
| **Auth** | JWT (HS256), bcryptjs (cost 12) |
| **Validation** | express-validator 7 |
| **Security** | Helmet, CORS, Rate Limiting, Input Sanitization, CSP |
| **Email** | Nodemailer + Gmail OAuth2 |
| **Deployment** | **Frontend: Vercel** • **Backend: Render** • **Database: MongoDB Atlas** |

### Folder Structure

```
synapse/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── middlewares/       # Auth, validation, error handling
│   ├── models/            # Mongoose schemas (User, Notes, Messages)
│   ├── routes/            # API route definitions
│   ├── services/          # Business logic (email)
│   ├── db.js              # MongoDB connection (cached)
│   ├── index.js           # Express app
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React Context (Auth, Notes)
│   │   ├── App.jsx        # Root component + routing
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Design system + animations
│   ├── public/
│   ├── index.html
│   ├── vercel.json        # Vercel SPA config
│   ├── package.json
│   └── .env.example
│
└── README.md
```

### Request / Auth Flow

```
1. User visits frontend (Vercel static)
2. Frontend checks localStorage for JWT
3. If token exists → validate via GET /api/user/getuser
4. User signs up → POST /api/user/signup → returns JWT
5. User logs in → POST /api/user/login → returns JWT
6. Authenticated requests include: Authorization: Bearer <token>
7. Backend fetchUser middleware verifies JWT, sets req.user
8. Notes CRUD operations scoped to req.user (authorization)
9. Logout → delete token from localStorage
```

### API Endpoints

#### Auth (`/api/user`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | Register new user |
| POST | `/login` | Login existing user |
| GET | `/getuser` | Get current user (protected) |

#### Notes (`/api/notes`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/getallnotes` | Get paginated notes (protected) |
| POST | `/createnote` | Create note (protected) |
| PUT | `/updatenote/:id` | Update note (protected, owner only) |
| DELETE | `/deletenote/:id` | Delete note (protected, owner only) |

#### Contact (`/api/message`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` | Send contact message |

### Security Features

- **Passwords**: bcrypt with cost factor 12
- **JWT**: HS256, 7-day expiry, sent in `Authorization: Bearer` header
- **Authorization**: Every note operation verifies ownership (`note.user === req.user`)
- **Input Validation**: express-validator on all endpoints, whitelist fields only
- **NoSQL Injection**: Mongoose sanitizeFilter + ObjectId validation middleware
- **XSS Protection**: Input sanitization middleware + Content Security Policy (CSP)
- **Rate Limiting**: 20 req/15min on auth routes, 60 req/min on notes CRUD
- **CORS**: Restricted to `FRONTEND_URL` origin
- **Headers**: Helmet with HSTS, CSP, no `X-Powered-By`, referrer/COOP/CORP policies
- **Body Limits**: 10kb JSON/urlencoded
- **Error Handling**: Centralized, no stack traces leaked

### Environment Variables

#### Backend
| Variable | Description |
|----------|-------------|
| `MONGOURI` | MongoDB Atlas connection string |
| `JWT_SECRET` | 32+ char random string for JWT signing |
| `PORT` | Local dev port (default 3000) |
| `FRONTEND_URL` | Production frontend origin for CORS |
| `GOOGLE_EMAIL_USER` | Gmail address for OAuth2 |
| `GOOGLE_CLIENT_ID` | Google Cloud OAuth2 Client ID |
| `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth2 Client Secret |
| `GOOGLE_REFRESH_TOKEN` | OAuth2 refresh token |
| `GOOGLE_REDIRECT_URI` | OAuth2 redirect URI |
| `CONTACT_RECEIVER` | Email to receive contact forms |

#### Frontend
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API base URL |

### Local Development

```bash
# Backend
cd backend
cp .env.example .env
# Edit .env with your values
npm install
npm run dev

# Frontend (separate terminal)
cd frontend
cp .env.example .env
# Edit .env with VITE_API_URL=http://localhost:3000
npm install
npm run dev
```

### Deployment

#### Frontend → Vercel
1. Push to GitHub
2. Import repo in Vercel (Frontend only)
3. Configure environment variables:
   - `VITE_API_URL` → Your Render backend URL (e.g., `https://synapse-backend.onrender.com`)
4. Deploy

#### Backend → Render
1. Push to GitHub
2. Create new Web Service on Render, connect GitHub repo
3. Root Directory: `backend`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add environment variables (see below)
7. Deploy

#### Backend Environment Variables (Render)
| Variable | Description |
|----------|-------------|
| `MONGOURI` | MongoDB Atlas connection string |
| `JWT_SECRET` | 32+ char random string for JWT signing |
| `PORT` | Render sets this automatically |
| `FRONTEND_URL` | Your Vercel frontend URL (e.g., `https://synapse.vercel.app`) |
| `GOOGLE_EMAIL_USER` | Gmail address for OAuth2 |
| `GOOGLE_CLIENT_ID` | Google Cloud OAuth2 Client ID |
| `GOOGLE_CLIENT_SECRET` | Google Cloud OAuth2 Client Secret |
| `GOOGLE_REFRESH_TOKEN` | OAuth2 refresh token |
| `GOOGLE_REDIRECT_URI` | OAuth2 redirect URI |
| `CONTACT_RECEIVER` | Email to receive contact forms |

### Known Issues

- **Windows Build**: `npm run build` may fail on Windows due to AppLocker blocking Rollup's native binary (`@rollup/rollup-win32-x64-msvc`). This is a Windows security policy issue, not a code issue. The build works correctly on Linux/macOS, Vercel, and Render. Use WSL2 or deploy directly to Vercel/Render for production builds.

### License

ISC