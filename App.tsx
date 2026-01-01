
import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { AuthState } from './types';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    isAuthenticated: false,
    username: null,
  });

  const handleLogin = (username: string) => {
    setAuth({ isAuthenticated: true, username });
  };

  const handleLogout = () => {
    setAuth({ isAuthenticated: false, username: null });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {!auth.isAuthenticated ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard username={auth.username || ''} onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
