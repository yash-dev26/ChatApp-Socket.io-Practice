var socket = io();

document.querySelector('#sendBtn').addEventListener('click', ()=>{
    const message = document.querySelector('#clientMessageInput').value;
    socket.emit('client_message', message);
    const div = document.createElement('div');
    div.classList.add('message', 'user');
    div.innerText = message;
    document.querySelector('.chat-messages').appendChild(div);
    document.querySelector('#clientMessageInput').value = '';
});

socket.on('server_message', (msg)=>{
  console.log('Message received from server:', msg);
    const div = document.createElement('div');
    div.classList.add('message', 'bot');
    div.innerText = msg;
    console.log(div);
    document.querySelector('.chat-messages').appendChild(div);
})
