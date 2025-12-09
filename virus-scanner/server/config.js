import dotenv from 'dotenv';

dotenv.config();

export const API_KEY = process.env.VT_API_KEY;
export const PORT = process.env.PORT || 3001;
export const PROXY_CORS_OPTIONS = { origin: true };
