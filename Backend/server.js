import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import http from 'http';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import availabilityRoutes from './routes/availabilityRoutes.js';
import businessRoutes from './routes/businessRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';

const PORT = Number(process.env.PORT) || 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello! Express connection is working.');
});

app.use('/api/auth' , authRoutes);
app.use('/api/availability', availabilityRoutes);
app.use('/api/businesses', businessRoutes);
app.use('/api/services', serviceRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Route not found.' });
});

const server = http.createServer(app);

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Please use a different port.`);
        process.exit(1);
    }
    throw error;
});

const startServer = async () => {
    await connectDB();
    server.listen(PORT, () => {
        console.log(`Server listening on http://localhost:${PORT}`);
    });
};

startServer().catch((error) => {
    console.error('Failed to start server:', error.message);
    process.exit(1);
});