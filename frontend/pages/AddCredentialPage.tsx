
import { useState } from 'react';
import { User } from '../../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { api } from '../services/api';

interface AddCredentialPageProps {
  user: User | null;
  onBack: () => void;
}

const AddCredentialPage: React.FC<AddCredentialPageProps> = ({ user, onBack }) => {
  const [formData, setFormData] = useState({
    url: '',
    nickname: '',
    account_id: '',
    account_password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setError('');

    // api.credentials -> api.credential
    const result = await api.credential.add({
      user_id: user.id,
      ...formData
    });

    if (result && 'error' in result) {
      if (result.error === 'NICKNAME_ALREADY_EXISTS') {
        setError('THIS NAME IS ALREADY IN USE');
      } else if (result.error === 'URL_ALREADY_EXISTS') {
        setError('THIS URL ALREADY EXISTS');
      } else {
        setError('FAILED TO SAVE DATA');
      }
      return;
    }

    onBack();
  };

  return (
    <div className="w-full">
      <h2 className="text-lg font-bold tracking-[0.15em] uppercase mb-10 text-center text-black">Add Account</h2>

      <form onSubmit={handleSubmit} className="w-full">
        {error && (
          <div className="mb-6 py-3 px-4 bg-red-50 border-l-2 border-red-500">
            <p className="text-[10px] text-red-600 font-bold tracking-[0.1em] uppercase">{error}</p>
          </div>
        )}

        <div className="space-y-1">
          <Input 
            label="URL" 
            placeholder="ENTER URL"
            value={formData.url}
            onChange={(e) => setFormData({...formData, url: e.target.value})}
            className="border-gray-200"
            required
          />
          <Input 
            label="NAME" 
            placeholder="ENTER NAME"
            value={formData.nickname}
            onChange={(e) => setFormData({...formData, nickname: e.target.value})}
            className="border-gray-200"
            required
          />
          <Input 
            label="ID" 
            placeholder="ENTER ID"
            value={formData.account_id}
            onChange={(e) => setFormData({...formData, account_id: e.target.value})}
            className="border-gray-200"
            required
          />
          <Input 
            label="PASSWORD" 
            type="password"
            placeholder="ENTER PASSWORD"
            value={formData.account_password}
            onChange={(e) => setFormData({...formData, account_password: e.target.value})}
            className="border-gray-200"
            required
          />
        </div>

        <div className="pt-10 space-y-3">
          <Button type="submit" className="w-full">SAVE</Button>
          <button 
            type="button" 
            onClick={onBack} 
            className="w-full h-11 text-[11px] font-bold tracking-[0.15em] uppercase text-dark-gray hover:text-black hover:shadow-md hover:scale-105 transition-colors"
          >
            CANCEL
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCredentialPage;
