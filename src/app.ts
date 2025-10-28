import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import routes from './routes/analyze';
import { logger } from './utils/logger';

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(logger);

// Routes
app.use('/api/analyze', routes);

export default app;