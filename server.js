import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app=express();

const PORT=process.env.PORT;// the process is used for loading the deatils from the env file
 app.get('/',(req,res)=>{
    res.send("Express server running");
 });
 app.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
 })