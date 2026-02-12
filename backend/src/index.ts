import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import contactRoutes from './routes/contact.routes';
import companyRoutes from './routes/company.routes';
import dealRoutes from './routes/deal.routes';
import taskRoutes from './routes/task.routes';
import noteRoutes from './routes/note.routes';
import activityRoutes from './routes/activity.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// API Info
app.get('/api/v1', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to CRM API v1',
    version: '1.0.0',
    endpoints: {
      auth: '/api/v1/auth',
      contacts: '/api/v1/contacts',
      companies: '/api/v1/companies',
      deals: '/api/v1/deals',
      tasks: '/api/v1/tasks',
      notes: '/api/v1/notes', // NEW
      activities: '/api/v1/activities', // NEW
    },
  });
});

// Routes
// Contact routes
app.use('/api/v1/contacts', contactRoutes);

// Company routes
app.use('/api/v1/companies', companyRoutes);

// Deal routes
app.use('/api/v1/deals', dealRoutes);

// Task routes
app.use('/api/v1/tasks', taskRoutes);

// Note routes
app.use('/api/v1/notes', noteRoutes);

// Activity routes
app.use('/api/v1/activities', activityRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
  });
});

// Error handler
app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📍 API Info: http://localhost:${PORT}/api/v1`);
});

export default app;
