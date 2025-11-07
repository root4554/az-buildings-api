import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { errorHandler } from './interface/http/middleware/errorHandler.js';
import { userRouter } from './interface/http/routes/userRoutes.js';
import { materialRoutes } from './interface/http/routes/materialRoutes.js';
import { locationRoutes } from './interface/http/routes/locationRoutes.js';
import { authRoutes } from './interface/http/routes/authRoutes.js';
import { roleRoutes } from './interface/http/routes/roleRoutes.js';
import { materialLocationRoutes } from './interface/http/routes/materialLocationRoutes.js';

const app = express();
const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

// CORS configuration: allow frontend dev origin and support credentials (e.g. cookies) if used.
// Adjust CORS_ORIGIN in your .env (.env.local/.env.prod) if needed.
const allowedOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';
app.use(cors({
	origin: allowedOrigin,
	credentials: true,
	methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
	allowedHeaders: ['Content-Type','Authorization']
}));
// Handle preflight for all routes explicitly (helps when custom headers appear)
app.options('*', cors());

app.use(pinoHttp({ logger }));
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/users', userRouter);
app.use('/materials', materialRoutes);
app.use('/locations', locationRoutes);
app.use('/roles', roleRoutes);
app.use('/material-locations', materialLocationRoutes);

app.use(errorHandler);

const port = Number(process.env.PORT || 3001);
app.listen(port, () => logger.info({ msg: 'Server started', port, corsOrigin: allowedOrigin }));
