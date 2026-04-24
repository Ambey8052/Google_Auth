import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import userRoutes from './routes/userRoutes.js'
import './config/db.js'

config();

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use('/api', userRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>{
    console.log(`server is running on the port : ${PORT}`)
})
