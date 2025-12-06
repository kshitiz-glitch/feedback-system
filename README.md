<div align="center">

# 🎯 Feedback Hub

### Enterprise-Grade Employee Feedback Management System

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

*A modern, scalable feedback collection platform built with the MERN stack*

[Features](#-features) • [Architecture](#-architecture) • [Quick Start](#-quick-start) • [API Reference](#-api-reference) • [Deployment](#-deployment)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Admin/Employee/Administrator)
- Secure password hashing with bcrypt
- Password reset via email

</td>
<td width="50%">

### 📝 Form Management
- Dynamic form builder with multiple question types
- Real-time form assignment to employees
- Per-admin data isolation
- Bulk employee import via CSV

</td>
</tr>
<tr>
<td width="50%">

### 📊 Analytics Dashboard
- Response rate tracking
- Visual data representations
- Export capabilities
- Admin-specific analytics

</td>
<td width="50%">

### 🎨 Modern UI/UX
- Dark/Light theme toggle
- Responsive design
- Smooth animations
- Intuitive navigation

</td>
</tr>
</table>

---

## 📸 Screenshots

<table>
<tr>
<td width="50%" align="center">

### Login Page
<img src="screenshots/login_page.png" alt="Login Page" width="400"/>

*Clean, modern login interface with dark theme support*

</td>
<td width="50%" align="center">

### Admin Dashboard
<img src="screenshots/admin_dashboard.png" alt="Admin Dashboard" width="400"/>

*Comprehensive admin panel with form management and analytics*

</td>
</tr>
</table>

---

## 🏗 Architecture

### System Overview

```mermaid
flowchart TB
    subgraph Client["🖥️ Client Layer"]
        UI[React 19 SPA]
        Router[React Router 7]
        Context[Theme Context]
    end

    subgraph API["⚡ API Gateway"]
        Express[Express.js 5]
        JWT[JWT Middleware]
        CORS[CORS Handler]
    end

    subgraph Services["🔧 Business Logic"]
        Auth[Auth Service]
        Forms[Form Service]
        Analytics[Analytics Service]
        Email[Email Service]
    end

    subgraph Data["💾 Data Layer"]
        MongoDB[(MongoDB Atlas)]
        Cache[In-Memory Cache]
    end

    subgraph External["🌐 External Services"]
        SendGrid[SendGrid API]
        Gmail[Gmail SMTP]
    end

    UI --> Router
    Router --> Express
    Express --> JWT
    JWT --> Auth
    JWT --> Forms
    JWT --> Analytics
    Auth --> MongoDB
    Forms --> MongoDB
    Analytics --> MongoDB
    Email --> SendGrid
    Email --> Gmail
```

### Data Model

```mermaid
erDiagram
    EMPLOYEE {
        ObjectId _id PK
        String empId UK
        String password
        String role
        String email
        ObjectId createdBy FK
        Date createdAt
    }
    
    FORM {
        ObjectId _id PK
        String title
        String description
        Array questions
        ObjectId createdBy FK
        Date createdAt
    }
    
    ASSIGNMENT {
        ObjectId _id PK
        ObjectId formId FK
        ObjectId employeeId FK
        Boolean completed
        Date assignedAt
    }
    
    RESPONSE {
        ObjectId _id PK
        ObjectId formId FK
        ObjectId employeeId FK
        Array answers
        Date submittedAt
    }

    EMPLOYEE ||--o{ FORM : creates
    EMPLOYEE ||--o{ ASSIGNMENT : receives
    FORM ||--o{ ASSIGNMENT : has
    FORM ||--o{ RESPONSE : collects
    EMPLOYEE ||--o{ RESPONSE : submits
```

### Request Flow

```mermaid
sequenceDiagram
    participant C as Client
    participant A as API Server
    participant M as Middleware
    participant R as Route Handler
    participant D as MongoDB

    C->>A: HTTP Request
    A->>M: CORS Check
    M->>M: JWT Validation
    alt Token Valid
        M->>R: Route to Handler
        R->>D: Database Query
        D-->>R: Query Result
        R-->>C: JSON Response
    else Token Invalid
        M-->>C: 401 Unauthorized
    end
```

---

## 🚀 Quick Start

### Prerequisites

| Requirement | Version |
|------------|---------|
| Node.js | 18+ |
| npm | 9+ |
| MongoDB | Atlas or Local |

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/feedback-systems.git
cd feedback-systems

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies
cd ../frontend && npm install
```

### Configuration

Create `backend/.env`:

```env
# Database
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/feedbackDB

# Security
JWT_SECRET=your-256-bit-secret-key

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Email (Optional)
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=SG.your-api-key
EMAIL_FROM="Feedback Hub <noreply@yourdomain.com>"
```

### Run Development Servers

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:5000 |

### Create Admin User

```bash
cd backend && npm run create-admin
```

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/register` | Register new user |
| `POST` | `/auth/login` | User login |
| `POST` | `/auth/forgot-password` | Request password reset |
| `POST` | `/auth/reset-password/:token` | Reset password |

### Admin Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/admin/my-forms` | Get admin's forms |
| `POST` | `/admin/forms` | Create new form |
| `PUT` | `/admin/forms/:id` | Update form |
| `DELETE` | `/admin/forms/:id` | Delete form |
| `POST` | `/admin/forms/:id/assign` | Assign form to employees |
| `GET` | `/admin/my-analytics` | Get admin analytics |

### User Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/user/assignments` | Get assigned forms |
| `POST` | `/response/submit` | Submit form response |

---

## 🐳 Deployment

### Docker

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f
```

### Render

1. Connect your GitHub repository
2. Create Web Service for backend
3. Create Static Site for frontend
4. Configure environment variables

### Vercel

```bash
# Deploy frontend
cd frontend && vercel

# Deploy backend (as serverless)
cd backend && vercel
```

---

## 📁 Project Structure

```
feedback-systems/
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Auth middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── scripts/         # Utility scripts
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
├── frontend/
│   ├── public/          # Static assets
│   └── src/
│       ├── components/  # Reusable components
│       ├── contexts/    # React contexts
│       ├── pages/       # Page components
│       └── services/    # API services
│
├── docker-compose.yml
├── render.yaml
└── vercel.json
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, React Router 7, Axios |
| **Backend** | Express.js 5, Node.js 18+ |
| **Database** | MongoDB Atlas, Mongoose 9 |
| **Authentication** | JWT, bcryptjs |
| **Email** | Nodemailer, SendGrid |
| **Deployment** | Docker, Render, Vercel |

---

## 📜 Scripts

### Backend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm start` | Start production server |
| `npm run create-admin` | Create admin user |
| `npm run create-users` | Bulk create users |
| `npm run promote-admin` | Promote user to administrator |

### Frontend

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using the MERN Stack**

[⬆ Back to Top](#-feedback-hub)

</div>
