import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import router from './routes/logRoutes';
import { startLogGeneration } from './services/logGenerator';

const app = express();


app.use(cors());
app.use(express.json());

connectDB();

app.use('/api', router);

export const logInterval = startLogGeneration();

export default app;