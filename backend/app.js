import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dbConnection } from "./database/dbConnection.js";
import { errorMiddleware } from "./error/error.js";
import reservationRouter from './route/reservationRoute.js';


const app = express();
dotenv.config({ path: "./config/config.env" });




app.use(cors({
  origin: 'http://localhost:5173', 
credentials: true
}));



app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use('/reservation', reservationRouter);

dbConnection();




app.use(errorMiddleware);

export default app;