import express from "express"
import authRouter from "./Modules/Auth/auth.controller.js";
import { PORT ,NODE_ENV} from "../config/config.service.js";
import connectDB from "./DB/connection.js";
import noteRouter from "./Modules/Note/note.controller.js";


async function bootstrap(){
const app =express()
const port = PORT;
await connectDB()
app.use(express.json())

app.use("/auth",authRouter)
app.use("/note",noteRouter)


app.use((error,req,res,next)=>{
    return NODE_ENV =="dev"? res.status(error.cause?.statuscode ?? 500).json({mesgErr:error.message,error,stack:error.stack})
    : res.status(error.cause?.statuscode ?? 500).json({mesgErr:error.message,error,stack:error.stack})  
})

app.listen(port,()=>{
    console.log(`sever is running ${port}`);
})
   
}
export default bootstrap;
