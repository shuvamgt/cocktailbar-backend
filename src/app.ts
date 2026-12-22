import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import authRouter from './routes/auth.route.js';
import drinkRouter from "./routes/drinks.route.js";
import cookieParser from "cookie-parser"
import categoryRouter from './routes/category.route.js';
import subscriberRouter from './routes/subscriber.route.js';
import eventRouter from './routes/event.route.js';
import barInfoRouter from './routes/barinfo.route.js';
import reservationRouter from './routes/reservation.route.js';
import pageRouter from './routes/page.route.js';
import pageSectionRouter from './routes/pageSection.route.js';
import { getDashboardStats } from './controller/dashboard.controller.js';
import upload from './middleware/upload.js';
import { authenticate } from './middleware/authenticate.js';

const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
  }));
app.use(cookieParser());
app.use(express.json());
dotenv.config();

// Serve uploaded files statically (e.g. /uploads/<filename>)
app.use('/uploads', express.static(path.join(process.cwd(), 'public', 'uploads')));

// Generic image upload (returns a public URL). Used by CMS image fields.
app.post('/upload', authenticate, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file provided' });
  }

  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const url = `${baseUrl}/uploads/${req.file.filename}`;
  console.log(url);
    return res.status(201).json({
    message: 'Image uploaded',
    url,
    filename: req.file.filename,
  });
});

app.use('/auth', authRouter);
app.use("/drinks",drinkRouter);
app.use("/category", categoryRouter);
app.use("/subscriber", subscriberRouter);
app.use("/events", eventRouter);
app.use("/bar", barInfoRouter);
app.use("/reservation", reservationRouter);
app.use("/pages", pageRouter);
app.use("/page-sections", pageSectionRouter);
app.get("/dashboard", getDashboardStats);

export default app;