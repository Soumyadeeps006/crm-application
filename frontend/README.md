# CRM System - Frontend

Modern, responsive frontend for the CRM System built with React, TypeScript, and Tailwind CSS.

---

## ✨ Features

- **Modern UI/UX** with shadcn/ui components
- **Responsive Design** works on all devices
- **Dashboard** with real-time metrics and charts
- **Contact Management** with advanced search and filters
- **Company Management** with contact linking
- **Deal Pipeline** Kanban board with drag-and-drop
- **Task Management** with priorities and due dates
- **Analytics** with interactive charts and date ranges
- **Email Templates** with WYSIWYG editor
- **Dark Mode Ready** (can be enabled)

---

## 🎨 Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Charts:** Recharts
- **Forms:** React Hook Form
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **State Management:** React Hooks + Context

---

## 📦 Installation

```bash
    # Install dependencies
    npm install

    # Create .env file
    cp .env.example .env

    # Edit .env with your API URL
    nano .env

    # Start development server
    npm run dev
```

---

## 🔧 Environment Variables

Create a `.env` file in the frontend directory:

```env
    # API Configuration
    VITE_API_URL=http://localhost:3000/api

    # App Configuration
    VITE_APP_NAME=CRM System
    VITE_APP_VERSION=1.0.0
```

For production, update `VITE_API_URL` to your deployed backend URL.

---

## 🚀 Development

```bash
    # Start development server (http://localhost:5173)
    npm run dev

    # Build for production
    npm run build

    # Preview production build
    npm run preview

    # Lint code
    npm run lint

    # Type check
    npm run type-check
```

---

## 📱 Pages & Features

### Dashboard
- Revenue overview with charts
- Recent activities feed
- Quick stats (contacts, companies, deals, tasks)
- Deal pipeline summary

### Contacts
- List view with search and filters
- Create/Edit/Delete operations
- Contact details with activities
- Export functionality (coming soon)

### Companies
- Company directory
- Contact associations
- Company profiles
- Search and filtering

### Deals
- Kanban pipeline view
- Drag-and-drop stage changes
- Deal value tracking
- Win/loss analytics

### Tasks
- Task list with status filters
- Priority-based sorting
- Due date tracking
- Task completion

### Analytics
- Revenue trends over time
- Deal pipeline metrics
- Activity analytics
- Custom date range selection

### Email Templates
- Template library
- WYSIWYG editor
- Variable substitution
- Send emails to contacts
- Template preview

---

## 🎨 UI Components

Built with **shadcn/ui**, the app includes:
- Buttons, Inputs, Selects
- Cards, Tables, Dialogs
- Badges, Tabs, Popovers
- Date Pickers, Dropdowns
- Loading states, Empty states
- Error messages
- Confirmation dialogs

---

## 📁 Project Structure

```
    frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ui/              # shadcn/ui components
    │   │   ├── layout/          # Layout components
    │   │   ├── auth/            # Auth components
    │   │   ├── shared/          # Shared components
    │   │   ├── dashboard/       # Dashboard components
    │   │   ├── contacts/        # Contact components
    │   │   ├── companies/       # Company components
    │   │   ├── deals/           # Deal components
    │   │   ├── tasks/           # Task components
    │   │   ├── analytics/       # Analytics components
    │   │   └── email-templates/ # Email template components
    │   │
    │   ├── pages/
    │   │   ├── auth/            # Login page
    │   │   ├── dashboard/       # Dashboard page
    │   │   ├── contacts/        # Contacts page
    │   │   ├── companies/       # Companies page
    │   │   ├── deals/           # Deals page
    │   │   ├── tasks/           # Tasks page
    │   │   ├── analytics/       # Analytics page
    │   │   └── email-templates/ # Email templates page
    │   │
    │   ├── services/            # API service layer
    │   ├── types/               # TypeScript types
    │   ├── lib/                 # Utilities and constants
    │   ├── App.tsx              # App component with routes
    │   └── main.tsx             # Entry point
    │
    ├── public/                  # Static assets
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── README.md
```

---

## 🎯 Key Features Explained

### Authentication
- JWT token-based authentication
- Protected routes with redirect
- Token stored in localStorage
- Auto-logout on token expiration

### Data Tables
- Sortable columns
- Search functionality
- Filters and pagination
- Bulk actions (coming soon)

### Forms
- Real-time validation
- Error messages
- Loading states
- Success notifications

### Analytics
- Interactive charts using Recharts
- Date range selection
- Multiple metric views
- Export data (coming soon)

### Responsive Design
- Mobile-first approach
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch-friendly on mobile
- Collapsible sidebar

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
    # Install Vercel CLI
    npm install -g vercel

    # Login
    vercel login

    # Deploy
    vercel

    # Deploy to production
    vercel --prod
```

### Netlify

```bash
    # Install Netlify CLI
    npm install -g netlify-cli

    # Login
    netlify login

    # Deploy
    netlify deploy

    # Deploy to production
    netlify deploy --prod
```

### Build Settings

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node Version:** 18.x

### Environment Variables (Production)

Set these in your hosting platform:
- `VITE_API_URL` - Your backend API URL (e.g., `https://api.yourapp.com/api`)

---

## 🔒 Security

- ✅ JWT authentication
- ✅ Protected routes
- ✅ Input sanitization
- ✅ XSS prevention
- ✅ CSRF protection (via API)

---

## 📝 Code Style

- **ESLint** for linting
- **Prettier** for formatting (recommended)
- **TypeScript** for type safety
- **Consistent naming** conventions

---

## 🧪 Testing (To Be Implemented)

```bash
    # Run tests
    npm test

    # Run tests with coverage
    npm run test:coverage

    # Run e2e tests
    npm run test:e2e
```

---

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
    module.exports = {
    theme: {
        extend: {
        colors: {
            primary: {...},
            secondary: {...},
        },
        },
    },
    }
```

### Adding New Pages

1. Create page component in `src/pages/`
2. Add route in `App.tsx`
3. Add navigation link in `Sidebar.tsx`
4. Create service methods in `src/services/`

---

## 🐛 Known Issues

- Drag-and-drop may not work on some touch devices
- Date picker requires manual input on some browsers
- Dark mode not yet implemented
- Offline mode not available

---

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Vite Documentation](https://vitejs.dev/)

---

## 📧 Support

For support, email support@crm-system.com or open an issue on GitHub.

---

## 📝 License

MIT License - see [LICENSE](crm-application\LICENSE) file for details
