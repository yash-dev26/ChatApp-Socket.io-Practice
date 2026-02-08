const express = require ('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

io.on('connection', (socket)=>{
    console.log('A user connected');

    setTimeout(() => {
        socket.emit('server_message', 'Hello 👋 How can I help you today?');
    }, 200);

    socket.on('client_message', (msg)=>{
        console.log('Message received from client:', msg);

        //socket.emit('server_message', `Echo: ${msg}`); // Send back to sender

        //socket.broadcast.emit('server_message', `Sorry, only one-on-one chat is supported.`); // Broadcast to all clients except sender
        io.emit('server_message', `Broadcast: ${msg}`); // Broadcast to all clients, including sender
        io.emit('server_message', `Sorry, we are down for maintenance.`); // Broadcast to all clients, including sender
        
    });

    // setInterval(() => {
    //     socket.emit('server_message', 'Hello from the server!');
    // }, 2000);



    socket.on('disconnect', ()=>{
        console.log('A user disconnected');
    });
})

app.use('/', express.static(__dirname + '/public'));

server.listen(3000, ()=>{
    console.log('Server is running on port 3000');
});