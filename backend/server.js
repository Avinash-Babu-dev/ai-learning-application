import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
import cors from 'cors'
import {fileURLToPath} from 'url'
import errorHandler from './middleware/errorHandler.js'
import connectDB from './config/db.js'
import path from 'path'
import authRoutes from './routes/authRoutes.js'
import documentRoutes from './routes/documentRoutes.js'
import flashcardRoutes from './routes/flashcardRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import quizRoutes from './routes/quizRoutes.js'
import progressRoutes from './routes/progressRoutes.js';
import studyPlanRoutes from './routes/studyPlanRoutes.js';
// idhi ES6 module __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// connectDB() ante mongodb ki connect avvudhi  
connectDB();

//Middleware ni cors tho handle cheyyadaniki
app.use(
cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
})
);
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// it's a static folder for uploads 
app.use('/uploads', express.static(path.join(__dirname,'uploads')));

// Serve landing page static files
app.use(express.static(path.join(__dirname, 'public')));

//routes
app.use('/api/auth',authRoutes);
app.use('/api/documents',documentRoutes);
app.use('/api/flashcards',flashcardRoutes);
app.use('/api/ai',aiRoutes);
app.use('/api/quizzes',quizRoutes);
app.use('/api/progress',progressRoutes);
app.use('/api/study-plans',studyPlanRoutes);

// Serve landing page at root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use(errorHandler)

// Catch-all handler for undefined routes
app.use((req, res) => {
    // If it's an API route that doesn't exist, return 404
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            success: false,
            error: 'API route not found',
            statusCode: 404
        });
    }
    
    // For all other routes, return a message
    // In production, you'd serve the React build here
    res.status(404).json({
        success: false,
        message: 'Route not found. React app should handle this route.',
        statusCode: 404
    });
});
const PORT = process.env.PORT || 8000;
app.listen(PORT, ()=> {
    console.log(`server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

process.on('unhandledRejection',(err)=>{
    console.error(`Error: ${err.message}`);
    process.exit(1);
})