import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogin = () => {
    if (username.trim()) {
      setIsLoggedIn(true);
      socketRef.current = io('http://localhost:5003');
      
      socketRef.current.on('previousMessages', (msgs) => {
        setMessages(msgs);
      });

      socketRef.current.on('newMessage', (msg) => {
        setMessages(prev => [...prev, msg]);
      });

      socketRef.current.on('userTyping', (user) => {
        setTypingUsers(prev => [...new Set([...prev, user])]);
        setTimeout(() => {
          setTypingUsers(prev => prev.filter(u => u !== user));
        }, 3000);
      });
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (input.trim() && socketRef.current) {
      socketRef.current.emit('sendMessage', { username, message: input });
      setInput('');
    }
  };

  const handleTyping = () => {
    if (socketRef.current) {
      socketRef.current.emit('typing', username);
      setTimeout(() => {
        socketRef.current?.emit('stopTyping', username);
      }, 2000);
    }
  };

  if (!isLoggedIn) {
    return (
      <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2>💬 Join Chat Room</h2>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          style={{ width: '100%', padding: '12px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button onClick={handleLogin} style={{ width: '100%', padding: '12px', backgroundColor: '#6C63FF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Join Chat
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <h2>💬 Real-Time Chat</h2>
      <p>Logged in as: <strong>{username}</strong></p>
      
      <div style={{ 
        height: '400px', 
        border: '1px solid #ddd', 
        borderRadius: '8px', 
        padding: '10px',
        overflowY: 'auto',
        backgroundColor: '#f9f9f9',
        marginBottom: '10px'
      }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            margin: '5px 0',
            padding: '8px 12px',
            borderRadius: '8px',
            backgroundColor: msg.username === username ? '#6C63FF' : '#e0e0e0',
            color: msg.username === username ? 'white' : 'black',
            maxWidth: '70%',
            marginLeft: msg.username === username ? 'auto' : '0'
          }}>
            <strong>{msg.username}:</strong> {msg.message}
            <div style={{ fontSize: '10px', opacity: 0.7 }}>
              {new Date(msg.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
        {typingUsers.length > 0 && (
          <div style={{ color: '#666', fontStyle: 'italic', padding: '5px' }}>
            {typingUsers.join(', ')} is typing...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyUp={handleTyping}
          style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#6C63FF', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Send
        </button>
      </form>
    </div>
  );
};

export default Chat;