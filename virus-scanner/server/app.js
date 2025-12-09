import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import ipRouter from './routes/ip.js';
import { PROXY_CORS_OPTIONS } from './config.js';

const app = express();
app.use(cors(PROXY_CORS_OPTIONS));
app.use(bodyParser.json());

app.use('/api/ip', ipRouter);

export default app;
