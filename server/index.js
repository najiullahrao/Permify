import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import dotenv from 'dotenv';


dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', authRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
