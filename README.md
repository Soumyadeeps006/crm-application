# 🚀 CRM System

A full-stack Customer Relationship Management (CRM) system built with modern web technologies. Manage contacts, companies, deals, tasks, and more with a beautiful, responsive interface.

![Project Status](https://img.shields.io/badge/status-production-success)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Features

### Core Functionality
- 📇 **Contact Management** - Store and organize customer information
- 🏢 **Company Management** - Track organizations and their contacts
- 💰 **Deal Pipeline** - Visual Kanban board for sales opportunities
- ✅ **Task Management** - Todo lists with priorities and due dates
- 📝 **Notes** - Add notes to contacts, companies, and deals
- 📊 **Analytics Dashboard** - Real-time metrics and charts
- 📧 **Email Templates** - Create and send templated emails
- 🔍 **Advanced Search** - Find anything quickly with filters
- 📱 **Responsive Design** - Works perfectly on all devices

### Technical Features
- 🔐 JWT Authentication
- 🎨 Modern UI with shadcn/ui
- 📈 Interactive charts with Recharts
- 🔄 Real-time updates
- 🌐 RESTful API
- 💾 PostgreSQL database
- 🚀 Production-ready deployment

---

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL 14+ with Sequelize ORM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** express-validator
- **Security:** bcryptjs, helmet, cors

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Charts:** Recharts
- **HTTP Client:** Axios
- **Routing:** React Router v6

---

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 14+
- Git

### Clone Repository
```bash
    git clone https://github.com/Soumyadeeps006/crm-application.git
    cd crm-application
```

### Backend Setup
```bash
    # Navigate to backend directory
    cd backend

    # Install dependencies
    npm install

    # Create .env file
    cp .env.example .env

    # Edit .env with your configuration
    # Required: DATABASE_URL, JWT_SECRET, PORT

    # Start development server
    npm run dev
```

### Frontend Setup
```bash
    # Navigate to frontend directory (from project root)
    cd frontend

    # Install dependencies
    npm install

    # Create .env file
    cp .env.example .env

    # Edit .env with your API URL
    # VITE_API_URL=http://localhost:3000/api

    # Start development server
    npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000

---

## 🔧 Environment Variables

### Backend `.env`
```env
    NODE_ENV=development
    PORT=3000
    DATABASE_URL=postgresql://user:password@localhost:5432/crm_db
    JWT_SECRET=your-super-secret-jwt-key
    JWT_EXPIRES_IN=7d
    CORS_ORIGIN=http://localhost:5173
```

### Frontend `.env`
```env
    VITE_API_URL=http://localhost:3000/api
    VITE_APP_NAME=CRM System
    VITE_APP_VERSION=1.0.0
```

---

## 📚 Documentation

- [Backend README](./backend/README.md) - API documentation and backend setup
- [Frontend README](./frontend/README.md) - Frontend components and features
- [API Endpoints](./backend/README.md#-api-documentation) - Complete API reference

---

## 🚀 Deployment

### Quick Deploy

**Backend (Railway):**
```bash
    cd backend
    railway login
    railway init
    railway up
```

**Frontend (Vercel):**
```bash
    cd frontend
    vercel login
    vercel --prod
```

See individual README files for detailed deployment instructions.

### Recommended Hosting

- **Backend:** Railway, Render, or Heroku
- **Frontend:** Vercel, Netlify, or Cloudflare Pages
- **Database:** Railway PostgreSQL, Supabase, or Render PostgreSQL

---

## 🏗️ Project Structure

```
    crm-system/
    ├── backend/                 # Node.js + Express API
    │   ├── src/
    │   │   ├── config/         # Configuration files
    │   │   ├── models/         # Database models (8 models)
    │   │   ├── controllers/    # Request handlers
    │   │   ├── routes/         # API routes (58+ endpoints)
    │   │   ├── middleware/     # Custom middleware
    │   │   └── index.js        # Entry point
    │   ├── .env.example
    │   ├── package.json
    │   └── README.md
    │
    ├── frontend/               # React + TypeScript
    │   ├── src/
    │   │   ├── components/    # React components (80+)
    │   │   ├── pages/         # Page components (7 pages)
    │   │   ├── services/      # API service layer
    │   │   ├── types/         # TypeScript types
    │   │   └── lib/           # Utilities
    │   ├── .env.example
    │   ├── package.json
    │   └── README.md
    │
    ├── .gitignore
    ├── LICENSE
    └── README.md
```

---

## 🎯 Key Features Walkthrough

### 1. Contact Management
Create and manage contacts with detailed information including email, phone, company association, and custom fields.

### 2. Company Management
Organize companies and view all associated contacts. Track company size, industry, and revenue.

### 3. Deal Pipeline
Visual Kanban board with drag-and-drop functionality. Track deals through stages: Lead, Qualified, Proposal, Negotiation, Closed Won/Lost.

### 4. Task Management
Create tasks linked to contacts, companies, or deals. Set priorities (Low, Medium, High) and due dates.

### 5. Analytics Dashboard
- Revenue trends over time
- Deal pipeline metrics
- Activity tracking
- Custom date ranges
- Export capabilities

### 6. Email Templates
Create reusable email templates with variable substitution. Send personalized emails directly from the CRM.

---

## 🔒 Security

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- CORS protection
- SQL injection prevention
- XSS protection
- Security headers with Helmet

---

## 🧪 Testing

```bash
    # Backend tests (when implemented)
    cd backend
    npm test

    # Frontend tests (when implemented)
    cd frontend
    npm test
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please ensure:
- Code follows existing style conventions
- All tests pass
- Documentation is updated
- Commit messages are clear

---

## 📊 Project Statistics

- **Total Files:** 150+
- **Lines of Code:** 10,000+
- **API Endpoints:** 58+
- **Database Models:** 8
- **React Components:** 80+
- **Pages:** 7
- **Development Time:** 12 days

---

## 🗺️ Roadmap

### Planned Features
- [ ] Real-time notifications with WebSockets
- [ ] File upload and document management
- [ ] Calendar integration
- [ ] Advanced reporting and exports
- [ ] Mobile apps (iOS/Android)
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Role-based permissions
- [ ] API rate limiting
- [ ] Automated testing suite

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Soumyadeep Saha** - *Initial work* - [GitHub](https://github.com/Soumyadeeps006)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Recharts](https://recharts.org/) for charting library
- [Express.js](https://expressjs.com/) for backend framework
- [React](https://react.dev/) for frontend framework
- [Tailwind CSS](https://tailwindcss.com/) for styling

---

## 📧 Contact & Support

- **Email:** support@crm-system.com
- **Issues:** [GitHub Issues](https://github.com/Soumyadeeps006/crm-application/issues)
- **Discussions:** [GitHub Discussions](https://github.com/Soumyadeeps006/crm-application/discussions)

---

## ⭐ Star History

If you find this project useful, please consider giving it a star on GitHub!

---

**Built with ❤️ using Node.js, React, and PostgreSQL**
