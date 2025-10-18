class ChatController {
    constructor(socket) {
        this.socket = socket;
        this.messages = [];
    }

    sendMessage(message) {
        this.messages.push(message);
        this.socket.emit('message', message);
    }

    receiveMessage(callback) {
        this.socket.on('message', (message) => {
            this.messages.push(message);
            callback(message);
        });
    }

    getMessages() {
        return this.messages;
    }
}

export default ChatController;