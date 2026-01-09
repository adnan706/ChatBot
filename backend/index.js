import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from 'cors'

import chatbotRoutes from './routes/chatbot.route.js';

const app = express();
dotenv.config();

const PORT = process.env.PORT || 3000;

//* Database Connect
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("Error Connecting to MongoDB:", error);
  });

  //* middleware
  app.use(cors());
  app.use(express.json());
  

  //*Defining Routes
app.use("/bot/v1/", chatbotRoutes)

app.listen(PORT, () => {
  console.log(`Server is Running on ${PORT}`);
});
