import http from "node:http";
import {Server} from "socket.io"
import express from "express";
import path from "node:path";

async function main(){
    const PORT = process.env.PORT ?? 8000;
    
    const app = express()
    app.use(express.static(path.resolve('./public')))

    const server = http.createServer(app);
    const io = new Server();//socketio server running differently
    io.attach(server);//attaching both

    io.on('connection', (socket) => {
        //socket.io('event-name','data')
        console.log(`A new socket has connected`, socket.id);
        socket.on('user:message', (data)=>{
            console.log('Message from socket', data);
            socket.broadcast.emit('server:message', data);
        })
        socket.on('user:typing', (data)=>{
            socket.broadcast.emit('server:user:typing', {id: socket.id});
        })
        socket.on('user:stop:typing', (data)=>{
            socket.broadcast.emit('server:stop:typing', {id: socket.id});
        })
        
    })

    server.listen(PORT, ()=>{
        console.log(`server is running on PORT ${PORT}`)
    })
}
main()