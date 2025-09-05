import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
import connectDB from './config/db.js';
import profileRoute from './routes/profile.js';
import cors from 'cors';

connectDB();
app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.json({message:"API is working"})
});

app.use('/api/users',profileRoute);

app.listen(PORT,()=>{
    console.log('server started at',PORT)
})