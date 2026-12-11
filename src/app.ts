import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRouter from './routes/auth.route.js';
import drinkRouter from "./routes/drinks.route.js";
import cookieParser from "cookie-parser"
import categoryRouter from './routes/category.route.js';
import subscriberRouter from './routes/subscriber.route.js';
import eventRouter from './routes/event.route.js';
import barInfoRouter from './routes/barinfo.route.js';
import openingHourRouter from './routes/openingHour.route.js';
import { getDashboardStats } from './controller/dashboard.controller.js';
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
app.use("/events", eventRouter);
app.use("/bar", barInfoRouter);
app.use("/opening-hours", openingHourRouter);
app.use("/dashboard",getDashboardStats);
export default app;