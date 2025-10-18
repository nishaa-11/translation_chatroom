import React from 'react';
import { Message } from '../../types';

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  return (
    <div className="message-list" style={{ backgroundColor: 'white', color: 'skyblue' }}>
      {messages.map((message, index) => (
        <div key={index} className="message-item">
          <strong>{message.user}</strong>: {message.text}
        </div>
      ))}
    </div>
  );
};

export default MessageList;