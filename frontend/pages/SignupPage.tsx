
import React, { useState } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { api } from '../services/api';

interface SignupPageProps {
  onSignupSuccess: () => void;
  onNavigateLogin: () => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onSignupSuccess, onNavigateLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (username.length < 4) {
      setError('ID must be at least 4 characters long.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    
    const result = await api.auth.signup(username, password);
    
    if (result && 'error' in result) {
      if (result.error === 'USER_ALREADY_EXISTS') {
        setError('THIS USERNAME IS ALREADY TAKEN');
      } else {
        setError('SIGNUP FAILED. PLEASE TRY AGAIN.');
      }
      return;
    }
    
    onSignupSuccess();
  };

  return (
    <div className="w-full">
      <h2 className="text-lg font-bold tracking-[0.15em] uppercase mb-10 text-center">Create Account</h2>
      
      <form onSubmit={handleSignup} className="w-full space-y-2">
        <Input 
          label="ID" 
          placeholder="ENTER ID (at least 4 characters)"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="text-sm py-2.5"
          required
        />
        <Input 
          label="PASSWORD" 
          type="password" 
          placeholder="ENTER PASSWORD (at least 6 characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="text-sm py-2.5"
          required
        />
        
        {error && <p className="text-[10px] tracking-widest text-red-500 mt-2 mb-4 uppercase text-center">{error}</p>}
        
        <Button type="submit" className="w-full mt-6 py-3.5 text-sm tracking-[0.1em]">SIGN UP</Button>
      </form>

      <div className="mt-8 text-center">
        <button 
          onClick={onNavigateLogin}
          className="text-[11px] tracking-[0.1em] text-dark-gray hover:text-black hover:shadow-md hover:scale-105 border-b border-transparent hover:border-black transition-all pb-0.5"
        >
          ALREADY HAVE AN ACCOUNT? LOGIN
        </button>
      </div>
    </div>
  );
};

export default SignupPage;
