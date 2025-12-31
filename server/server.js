import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import userRouter from './routes/userRoutes.js';

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Import and connect to the database
await connectDB();

// Middleware setup
const allowedOrigins = ['http://localhost:5173', 'https://mern-authentication-client-one.vercel.app'];
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

// Setup routes
app.get('/', (req, res) => {
    res.send('Server is up and running!');
})

app.use('/api/user', userRouter);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});