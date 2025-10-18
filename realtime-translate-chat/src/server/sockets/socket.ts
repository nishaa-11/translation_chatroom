import { Server } from "socket.io";
import { createServer } from "http";
import { TranslationService } from "../services/translationService";

const httpServer = createServer();
const io = new Server(httpServer);
const translationService = new TranslationService();

io.on("connection", (socket) => {
    console.log("A user connected: " + socket.id);

    socket.on("sendMessage", async (data) => {
        const { message, language } = data;
        const translatedMessage = await translationService.translateMessage(message, language);
        
        // Emit the translated message to all connected clients
        io.emit("receiveMessage", {
            message: translatedMessage,
            language: language,
            senderId: socket.id,
        });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected: " + socket.id);
    });
});

export const startSocketServer = (port) => {
    httpServer.listen(port, () => {
        console.log(`Socket server is running on port ${port}`);
    });
};