import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import ideaRoutes from './routes/idea.routes';
import { sequelize } from './config/database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);

// Database connection and server start
sequelize.sync().then(() => {
    console.log('Database connected');
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Database connection failed:', err);
});
