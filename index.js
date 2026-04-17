import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import { connectDB } from './src/config/db.js';
import { swaggerSpec } from './src/config/swagger.js';
import authRoutes from './src/routes/auth.routes.js';
import userRoutes from './src/routes/user.routes.js';
import customerRoutes from './src/routes/customer.routes.js';
import { errorHandler } from './src/middlewares/errorHandler.js';
import 'dotenv/config';

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/customers', customerRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

// Global error handler (must be last)
app.use(errorHandler);

connectDB().then(() =>
  app.listen(process.env.PORT || 3000, () =>
    console.log(`Server running on port ${process.env.PORT || 3000}`)
  )
);