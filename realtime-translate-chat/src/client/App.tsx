import React from 'react';
import ChatRoom from './components/ChatRoom';
import './styles/global.css';

const App: React.FC = () => {
    return (
        <div style={{ backgroundColor: '#87CEEB', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <ChatRoom />
        </div>
    );
};

export default App;