# CRM System - Backend

Backend API for the CRM System built with Node.js, Express, and PostgreSQL.

---

## 🚀 Features

- **RESTful API** with 58+ endpoints
- **JWT Authentication** with secure token management
- **PostgreSQL Database** with Sequelize ORM
- **Input Validation** and error handling
- **Activity Logging** for audit trails
- **Email Templates** with variable substitution
- **Analytics** with comprehensive metrics
- **Modular Architecture** for scalability

---

## 📋 API Modules

- **Authentication** - Login, logout, token management
- **Contacts** - CRUD operations with search and filters
- **Companies** - Company management with contact linking
- **Deals** - Pipeline management with stages
- **Tasks** - Task tracking with priorities and due dates
- **Notes** - Note-taking linked to contacts/companies/deals
- **Activities** - Activity logging and history
- **Email Templates** - Template creation and email sending
- **Analytics** - Revenue, deals, and activity metrics

---

## 🛠️ Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** PostgreSQL 14+
- **ORM:** Sequelize
- **Authentication:** JWT (jsonwebtoken)
- **Validation:** express-validator
- **Security:** bcryptjs, helmet, cors
- **Email:** Nodemailer

---

## 📦 Installation

```bash
    # Install dependencies
    npm install

    # Create .env file
    cp .env.example .env

    # Edit .env with your configuration
    nano .env

    # Run database migrations
    npm run migrate

    # Start development server
    npm run dev
```

---

## 🔧 Environment Variables

Create a `.env` file in the backend directory:

```env
    # Server Configuration
    NODE_ENV=development
    PORT=3000

    # Database Configuration
    DATABASE_URL=postgresql://user:password@localhost:5432/crm_db
    # OR individual database config
    DB_HOST=localhost
    DB_PORT=5432
    DB_NAME=crm_db
    DB_USER=postgres
    DB_PASSWORD=your_password

    # JWT Configuration
    JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
    JWT_EXPIRES_IN=7d

    # CORS Configuration
    CORS_ORIGIN=http://localhost:5173

    # Email Configuration (Optional)
    EMAIL_SERVICE=gmail
    EMAIL_USER=your-email@gmail.com
    EMAIL_PASS=your-app-password
    EMAIL_FROM=CRM System <noreply@crm.com>
```

---

## 📚 API Documentation

### Authentication
```
    POST   /api/auth/register     - Register new user
    POST   /api/auth/login        - Login user
    POST   /api/auth/logout       - Logout user
    GET    /api/auth/me           - Get current user
```

### Contacts
```
    GET    /api/contacts          - Get all contacts (with filters)
    GET    /api/contacts/:id      - Get single contact
    POST   /api/contacts          - Create contact
    PUT    /api/contacts/:id      - Update contact
    DELETE /api/contacts/:id      - Delete contact
    GET    /api/contacts/:id/activities - Get contact activities
```

### Companies
```
    GET    /api/companies         - Get all companies
    GET    /api/companies/:id     - Get single company
    POST   /api/companies         - Create company
    PUT    /api/companies/:id     - Update company
    DELETE /api/companies/:id     - Delete company
    GET    /api/companies/:id/contacts - Get company contacts
```

### Deals
```
    GET    /api/deals             - Get all deals
    GET    /api/deals/:id         - Get single deal
    POST   /api/deals             - Create deal
    PUT    /api/deals/:id         - Update deal
    DELETE /api/deals/:id         - Delete deal
    PATCH  /api/deals/:id/stage   - Update deal stage
    GET    /api/deals/pipeline    - Get pipeline view
```

### Tasks
```
    GET    /api/tasks             - Get all tasks
    GET    /api/tasks/:id         - Get single task
    POST   /api/tasks             - Create task
    PUT    /api/tasks/:id         - Update task
    DELETE /api/tasks/:id         - Delete task
    PATCH  /api/tasks/:id/status  - Update task status
```

### Notes
```
    GET    /api/notes             - Get all notes
    GET    /api/notes/:id         - Get single note
    POST   /api/notes             - Create note
    PUT    /api/notes/:id         - Update note
    DELETE /api/notes/:id         - Delete note
```

### Email Templates
```
    GET    /api/email-templates   - Get all templates
    GET    /api/email-templates/:id - Get single template
    POST   /api/email-templates   - Create template
    PUT    /api/email-templates/:id - Update template
    DELETE /api/email-templates/:id - Delete template
    POST   /api/email-templates/:id/send - Send email
```

### Analytics
```
    GET    /api/analytics/overview      - Get overview metrics
    GET    /api/analytics/revenue       - Get revenue analytics
    GET    /api/analytics/deals-pipeline - Get pipeline analytics
    GET    /api/analytics/activities    - Get activity metrics
```

---

## 🗄️ Database Schema

The system uses 8 main models:
- **User** - System users with authentication
- **Contact** - Individual contacts
- **Company** - Organizations
- **Deal** - Sales opportunities
- **Task** - Todo items
- **Note** - Text notes
- **Activity** - Audit log
- **EmailTemplate** - Email templates

See the models directory for detailed schema definitions.

---

## 🧪 Testing

```bash
    # Run tests (when implemented)
    npm test

    # Run tests with coverage
    npm run test:coverage
```

---

## 📁 Project Structure

```
    backend/
    ├── src/
    │   ├── config/           # Configuration files
    │   ├── models/           # Database models
    │   ├── controllers/      # Request handlers
    │   ├── routes/           # API routes
    │   ├── middleware/       # Custom middleware
    │   └── index.js          # Entry point
    ├── .env.example          # Example environment variables
    ├── .gitignore
    ├── package.json
    └── README.md
```

---

## 🚀 Deployment

### Railway

```bash
    # Install Railway CLI
    npm install -g @railway/cli

    # Login and initialize
    railway login
    railway init

    # Set environment variables
    railway variables set NODE_ENV=production
    railway variables set DATABASE_URL=<your-db-url>
    railway variables set JWT_SECRET=<your-secret>

    # Deploy
    railway up
```

### Render

1. Create new Web Service
2. Connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables
6. Deploy

---

## 🔒 Security Best Practices

- ✅ JWT tokens for authentication
- ✅ Password hashing with bcrypt
- ✅ Input validation on all endpoints
- ✅ CORS configuration
- ✅ Helmet for security headers
- ✅ Rate limiting (recommended to add)
- ✅ SQL injection prevention via Sequelize

---

## 📝 License

MIT License - see [LICENSE](crm-application\LICENSE) file for details

---

## 👥 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🐛 Known Issues

- Email sending requires SMTP configuration
- File uploads not yet implemented
- WebSocket notifications not yet implemented

---

## 📧 Support

For support, email support@crm-system.com or open an issue on GitHub.
