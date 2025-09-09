import dotenv from "dotenv"
import express from "express"
import app from "./app.js"
import conn from "./db/index.js"
dotenv.config({path:"C:/Users/BIT/Desktop/backend/.env",override:true})


const PORT=process.env.PORT||3000

conn()//first connect t db then only start listening
    .then(app.listen(PORT,()=>{
            console.log(`listening on post ${PORT}`)
        })
    )
    .catch((e)=>{
        console.error(`MongoDB connection Error: ${e}`)
        process.exit(1)
    })
