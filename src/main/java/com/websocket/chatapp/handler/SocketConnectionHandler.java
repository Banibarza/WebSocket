package com.websocket.chatapp.handler;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

public class SocketConnectionHandler extends TextWebSocketHandler {

    // Lista sincronizada para guardar las sesiones activas
    private static final List<WebSocketSession> sessions =
            Collections.synchronizedList(new ArrayList<>());

    // Cuando un cliente se conecta
    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        sessions.add(session);
        System.out.println("Cliente conectado: " + session.getId());
    }

    // Cuando un cliente se desconecta
    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        sessions.remove(session);
        System.out.println("Cliente desconectado: " + session.getId());
    }

    // Cuando se recibe un mensaje
    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {

        // Enviar el mensaje a todos menos al que lo envió
        for (WebSocketSession webSocketSession : sessions) {
            if (!session.equals(webSocketSession) && webSocketSession.isOpen()) {
                webSocketSession.sendMessage(message);
            }
        }
    }
}
