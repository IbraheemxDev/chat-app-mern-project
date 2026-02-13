import express from 'express'
import "dotenv/config"
import cors from "cors"
import http, { createServer } from "http"
import connectDB from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import { measureMemory } from 'vm';
import {Server} from "socket.io"
import messageRouter from './routes/messageRoutes.js';
//create express app and HTTP server
const app = express();
const server=http.createServer(app)

//Initalize socket.io
export const io=new Server(server,{
    cors:{origin:"*"}
})
export const userSocketMap={};//{userId:socketId}
//socket io sonnection handler
io.on("connection",(socket)=>{
    const userId=socket.handshake.query.userId;
    console.log("User connected ",userId)
    if(userId){
        userSocketMap[userId]=socket.id;

    }
    //Emit online user to all conneted clients
    io.emit("getOnlineUsers",Object.keys(userSocketMap))
    socket.on("disconnet",()=>{
        console.log("User Disconneted",userId) 
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
        
    })
})
//middleWare Setup
app.use(express.json({  limit:"4mb"}));
app.use(cors());


//routes setup
app.use("/api/status",(req,res)=>res.send("Server Is Live"));
app.use("/api/auth",userRouter )
app.use("/api/messages",messageRouter)
//connect to mongo db
await connectDB()


const PORT =process.env.PORT || 5000;
server.listen(PORT,()=>console.log("Server is running on PORT:",PORT))