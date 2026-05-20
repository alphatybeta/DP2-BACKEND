import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import noteRoutes from "./routes/noteRoutes.js";

dotenv.config();
console.log(process.env.CLOUDINARY_API_KEY);
connectDB();

const app=express();

app.use(cors());

app.use(express.json());

app.get("/",(req,res)=>{
res.send("Server Running");
});
app.use("/api/notes",noteRoutes);

const PORT=process.env.PORT;

app.listen(PORT,()=>{
console.log(`Running ${PORT}`);
});