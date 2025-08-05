import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { LogoIcon } from './Icons';

interface LoginPageProps {
  onLogin: () => void;
  isAuthenticated: boolean;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, isAuthenticated }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Hardcoded credentials for demonstration
    if (username === 'admin' && password === 'password') {
      onLogin();
    } else {
      setError('Invalid username or password.');
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-dark-1 text-light-1">
      <div className="w-full max-w-md p-8 space-y-8 bg-dark-2 rounded-2xl shadow-lg">
        <div className="text-center">
            <div className="inline-block mb-4">
              <LogoIcon className="h-10" />
            </div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Login</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark-3 border-dark-3 rounded-lg px-3 py-2 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
            />
          </div>

          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-brand-red hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-2 focus:ring-red-500 transition-colors"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
