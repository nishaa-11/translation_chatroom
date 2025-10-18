import { Server } from "socket.io";
import { TranslationService } from "../services/translator";

const chatSocket = (io: Server) => {
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("sendMessage", async (data) => {
      const { message, fromLanguage, toLanguage } = data;

      // Translate the message
      const translatedMessage = await TranslationService.translateMessage(message, fromLanguage, toLanguage);

      // Emit the translated message to the other user
      socket.broadcast.emit("receiveMessage", {
        message: translatedMessage,
        language: toLanguage,
        senderId: socket.id,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

export default chatSocket;