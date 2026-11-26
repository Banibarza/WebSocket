# 🗨️ Chat en tiempo real con Spring WebSocket

Chat grupal en tiempo real hecho con **Spring Boot** y **WebSocket**. Cada mensaje que envía un usuario llega al instante a todos los demás que están conectados, sin recargar la página.

![Java](https://img.shields.io/badge/Java_17-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot_3.5-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![WebSocket](https://img.shields.io/badge/WebSocket-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Thymeleaf](https://img.shields.io/badge/Thymeleaf-005F0F?style=flat-square&logo=thymeleaf&logoColor=white)

<!-- Agrega aquí un GIF con dos ventanas chateando:
![Demo](docs/demo.gif)
-->

## ⚙️ Cómo funciona

```
Usuario A  ──mensaje──►  Servidor (ws://localhost:8080/hola)  ──►  Usuarios B, C, D…
```

- **`WebSocketConfig`** registra el endpoint `/hola` con `@EnableWebSocket`.
- **`SocketConnectionHandler`** guarda las sesiones activas en una lista sincronizada:
  - al **conectarse** un cliente, agrega su sesión;
  - al **recibir un mensaje**, lo reenvía a todas las demás sesiones abiertas;
  - al **desconectarse**, la elimina.
- **El cliente** (`app.js`) envía cada mensaje como JSON `{ name, message }` y muestra los propios a la derecha y los de los demás a la izquierda.

## ▶️ Cómo ejecutarlo

**Requisitos:** Java 17.

```bash
./mvnw spring-boot:run
```

1. Abre **http://localhost:8080** en dos o más pestañas o navegadores.
2. Escribe un nombre en cada una y presiona **Connect**.
3. Envía mensajes y míralos aparecer en las demás ventanas.

## 📁 Estructura

```
src/main/
├── java/com/websocket/chatapp/
│   ├── ChatappApplication.java
│   ├── config/WebSocketConfig.java              # Endpoint /hola
│   ├── controller/HomeController.java           # Sirve la página del chat
│   └── handler/SocketConnectionHandler.java     # Reenvía los mensajes
└── resources/
    ├── templates/client.html                    # Interfaz del chat
    └── static/app.js                            # Cliente WebSocket
```

---

Hecho por **Bani Rafael Juárez Barza** · [LinkedIn](https://www.linkedin.com/in/bani-rafael-juarez-barza-67711b2b2/)
