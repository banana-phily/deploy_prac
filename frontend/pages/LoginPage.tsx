
import React, { useState } from 'react';
import { LockIcon } from '../components/Icons';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { api } from '../services/api';
import { User } from '../../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onNavigateSignup: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onNavigateSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username.length < 4) {
      setError('ID must be at least 4 characters long.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    const user = await api.auth.login(username, password);
    if (user) {
      onLogin(user);
    } else {
      setError('AUTHENTICATION FAILED');
    }
  };

  return (
    <div className="w-full text-center">
      <div className="mb-12 flex flex-col items-center">
        <div className="p-5 border border-black mb-6">
          <LockIcon className="w-8 h-8 text-black" />
        </div>
        <h1 className="text-xl font-bold tracking-[0.2em] uppercase">Password Manager</h1>
      </div>

      <form onSubmit={handleLogin} className="w-full mt-8 space-y-4">
        <Input 
          placeholder="ENTER ID" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="text-sm py-3 text-center border-gray-200 placeholder:text-gray-400"
          required
        />
        <Input 
          type="password" 
          placeholder="ENTER PASSWORD" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-sm py-3 text-center border-gray-200 placeholder:text-gray-400"
          required
        />
        {error && <p className="text-[10px] tracking-widest text-red-500 mb-4 uppercase">{error}</p>}
        
        <Button type="submit" className="w-full mt-4 py-3.5 text-sm tracking-[0.1em]">LOGIN</Button>
      </form>

      <div className="mt-12">
        <button 
          onClick={onNavigateSignup}
          className="text-[11px] tracking-[0.1em] text-dark-gray hover:text-black hover:shadow-md hover:scale-105 border-b border-transparent hover:border-black transition-all pb-0.5"
        >
          CREATE NEW ACCOUNT
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
