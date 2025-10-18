export interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: Date;
    language: string;
}

export interface User {
    id: string;
    username: string;
    language: string;
}