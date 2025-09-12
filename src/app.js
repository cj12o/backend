import express from "express"
import cors from "cors"

const app=express()

//basic configuration
app.use(express.json({limit:"16kb"}))//use  is a middleware ,express.json() means anybody can send json data limit 16KB
//i want that user should be able to send the data with url itself
app.use(express.urlencoded({extended:true,limit:"16kb"}))//extended true for newly formatted ,clarify ??
//i want that public part should be publically visible 
app.use(express.static("public"))
//use cors
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",")||"http://localhost:5173",
    credentials:true,
    methods:["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
    allowedHeaders:["Content-Type","Authorization"]
}))




//----------------------------------------Routing-----------------------------------------------------------------------------------------

import healthcheckrouter from "./routes/healthcheck.route.js" //if export default we can use any name so in place of router i used healthcheckrouter
import authrouter from "./routes/auth.route.js"

app.use("/api/v1/healthcheck",healthcheckrouter) //adiitional router acc to prd
app.use("/api/v1/auth",authrouter)

app.get('/',(req,resp)=>{
    resp.send("welcome to basecamp")
})

export default app;

