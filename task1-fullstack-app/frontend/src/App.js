import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import './App.css';
function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:5002/api/auth/me', {
          credentials: 'include'
        });
        const data = await response.json();
        if (data.user) {
          setUser(data.user);
        }
      } catch (error) {
        console.log('Not authenticated');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);
  const handleLogin = (userData) => setUser(userData);
  const handleSignup = (userData) => setUser(userData);
  const handleLogout = async () => {
    await fetch('http://localhost:5002/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    setUser(null);
  };
  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  }
  if (!user) {
    if (showSignup) {
      return <Signup onSignup={handleSignup} />;
    }
    return (
      <div className="App">
        <Login onLogin={handleLogin} />
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button onClick={() => setShowSignup(true)} style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Need an account? Signup
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="App">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#2C2C54', color: 'white' }}>
        <h1>🌟 Codveda Full-Stack App</h1>
        <div>
          <span style={{ marginRight: '20px' }}>Welcome, {user.name}!</span>
          <button onClick={handleLogout} style={{ padding: '8px 16px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
      <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Dashboard</h2>
        <p>Welcome to your dashboard! You are logged in as: <strong>{user.email}</strong></p>
        <p>Role: <strong>{user.role}</strong></p>
        <div style={{ background: '#f9f9f9', padding: '20px', borderRadius: '8px', marginTop: '20px' }}>
          <h3>User Info</h3>
          <pre>{JSON.stringify(user, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
export default App;
