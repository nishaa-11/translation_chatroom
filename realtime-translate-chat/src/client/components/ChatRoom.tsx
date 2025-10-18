import React, { useEffect, useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import LanguageSelector from './LanguageSelector';
import './ChatRoom.css';

const ChatRoom = () => {
    const [messages, setMessages] = useState([]);
    const [language, setLanguage] = useState('en');
    const socket = useSocket();

    useEffect(() => {
        socket.on('message', (message) => {
            setMessages((prevMessages) => [...prevMessages, message]);
        });

        return () => {
            socket.off('message');
        };
    }, [socket]);

    const handleSendMessage = (message) => {
        socket.emit('sendMessage', { message, language });
    };

    return (
        <div className="chat-room">
            <LanguageSelector selectedLanguage={language} onLanguageChange={setLanguage} />
            <MessageList messages={messages} />
            <MessageInput onSendMessage={handleSendMessage} />
        </div>
    );
};

export default ChatRoom;