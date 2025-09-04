import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import chatbotRoute from './routes/chatbot.route.js';

const app = express()
dotenv.config();

const port = process.env.PORT || 3000

//middleware
app.use(express.json());
app.use(cors());

//database connection code
mongoose.connect(process.env.mongodb_url)
.then(() => {
  console.log('Database connected successfully')
}).catch((err) => {
  console.error('error connecting to mongodb:', err)
})

//routing
app.use('/bot/v1/', chatbotRoute); 

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})
