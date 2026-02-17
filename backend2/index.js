import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import router from "./route/routes.js";
import { DBconnection } from "./db/dbconnection.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use("/api/auth", router);

const port = 5000;

DBconnection(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD);

app.listen(port, () => {
  console.log("server running at port 5000✅");
});
