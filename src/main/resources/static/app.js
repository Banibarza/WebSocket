let ws;
let currentUser;

function connect() {
    // Conectamos al endpoint del servidor
    ws = new WebSocket("ws://localhost:8080/hola");

    ws.onmessage = function (event) {
        printMessage(event.data);
    };

    // Bloqueamos campos tras conectar para evitar errores
    document.getElementById("connectButton").disabled = true;
    document.getElementById("connectButton").value = "Conectado";
    document.getElementById("name").disabled = true;
    currentUser = document.getElementById("name").value;
}

function printMessage(data) {
    let messagesContainer = document.getElementById("messages");
    let messageData = JSON.parse(data);
    
    let newMessage = document.createElement("div");
    // Clase para mensajes de otros usuarios
    newMessage.className = "incoming-message"; 
    newMessage.innerHTML = messageData.name + " : " + messageData.message;
    
    messagesContainer.appendChild(newMessage);
}

function sendToGroupChat() {
    if (!ws || ws.readyState !== WebSocket.OPEN) {
        alert("Primero presiona Connect");
        return;
    }

    let messageInput = document.getElementById("message");
    let messageText = messageInput.value;

    let messageObject = {
        name: currentUser,
        message: messageText
    };

    // Dibujamos nuestro mensaje en la pantalla (lado derecho)
    let messagesContainer = document.getElementById("messages");
    let newMessage = document.createElement("div");
    newMessage.className = "outgoing-message";
    newMessage.innerHTML = messageText + " : " + currentUser;
    messagesContainer.appendChild(newMessage);

    // Enviamos al servidor como JSON string
    ws.send(JSON.stringify(messageObject));
    messageInput.value = ""; 
}