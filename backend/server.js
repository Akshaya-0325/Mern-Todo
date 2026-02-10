import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import todoRoutes from "./routes/todoroute.js";
import path from 'path';
const PORT=process.env.PORT || 5000;
import cors from 'cors';

dotenv.config(); //load .env values (like MONGO_URL)

const app=express();


// app.get("/",(req,res)=>{
//     res.send("Server is ready!!  ")
// });
app.use(express.json());//→ allows JSON data in requests (POST, PATCH)
app.use(cors());  //allows frontend (React) to access backend APIs

app.use("/api/todos",todoRoutes);

// const __dirname=path.resolve();

// if (process.env.MODE_ENV==='production'){
//     app.use(express.static(path.join(__dirname,"/frontend/dist")));
//     app.get("*",(req,res)=>{
//         res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"));
//     });
// }


app.listen(PORT,()=>{
    connectDB();
    console.log("Server started at http://localhost:5000");
});