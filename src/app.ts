import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.route.js';
import drinkRouter from "./routes/drinks.route.js";
import cookieParser from "cookie-parser"
import categoryRouter from './routes/category.route.js';
import subscriberRouter from './routes/subscriber.route.js';
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
  }));
  app.use(cookieParser());
app.use(express.json());
dotenv.config();

app.use('/auth', authRouter);
app.use("/drinks",drinkRouter);
app.use("/category", categoryRouter);
app.use("/subscriber", subscriberRouter);
export default app;