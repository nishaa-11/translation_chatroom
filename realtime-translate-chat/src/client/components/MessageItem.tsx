import React from 'react';
import './MessageItem.css';

interface MessageItemProps {
    message: {
        id: string;
        text: string;
        sender: string;
        timestamp: string;
    };
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
    return (
        <div className="message-item">
            <div className="message-sender">{message.sender}</div>
            <div className="message-text">{message.text}</div>
            <div className="message-timestamp">{new Date(message.timestamp).toLocaleTimeString()}</div>
        </div>
    );
};

export default MessageItem;