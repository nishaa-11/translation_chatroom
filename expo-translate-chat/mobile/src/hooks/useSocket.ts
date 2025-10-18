import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const useSocket = (serverUrl: string) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        const newSocket = io(serverUrl);
        setSocket(newSocket);
        socketRef.current = newSocket;

        newSocket.on('message', (message) => {
            setMessages((prevMessages) => [...prevMessages, message]);
        });

        return () => {
            newSocket.disconnect();
        };
    }, [serverUrl]);

    const sendMessage = (message: string) => {
        if (socketRef.current) {
            socketRef.current.emit('message', message);
        }
    };

    return { messages, sendMessage };
};

export default useSocket;