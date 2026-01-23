
import { useState } from 'react';
import { User, Credential } from '../../types';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { CopyIcon } from '../components/Icons';
import { api } from '../services/api';

interface DashboardProps {
  user: User | null;
  onLogout: () => void;
  onNavigateAdd: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout, onNavigateAdd }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Credential[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!user) return;
    
    setHasSearched(true);
    const data = await api.credential.search(user.id, searchQuery);
    setResults(data);
  };

  const handleDelete = async (id: string, nickname: string) => {
    if (!id) return;
    if (!window.confirm(`ARE YOU SURE YOU WANT TO DELETE "${nickname.toUpperCase()}"?`)) {
      return;
    }

    // 1. 서버(또는 Mock DB)에 삭제 요청
    const success = await api.credential.remove(id);
    
    if (success) {
      // 2. 함수형 업데이트를 사용하여 최신 상태 기반으로 결과 리스트와 검색 상태를 동시에 관리
      setResults(prev => {
        const updated = prev.filter(item => item.id !== id);
        
        // 3. 필터링 후 남은 항목이 없다면 검색 상태를 초기화
        if (updated.length === 0) {
          setHasSearched(false);
          setSearchQuery(''); // 검색창도 비워줌으로써 초기 상태로 유도
        }
        
        return updated;
      });
    } else {
      alert('FAILED TO DELETE RECORD. PLEASE TRY AGAIN.');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-12 pb-4 border-b border-gray-100">
        <div className="text-[11px] tracking-[0.05em] uppercase">
          <span className="text-dark-gray mr-2">ACCOUNT:</span>
          <span className="font-bold text-black">{user?.username}</span>
        </div>
        <div className="flex gap-2 items-center">
          <button 
            onClick={onNavigateAdd} 
            className="h-8 px-4 border border-black text-[10px] tracking-[0.1em] font-bold hover:bg-black hover:text-white hover:shadow-md hover:scale-105 transition-all uppercase"
          >
            ADD
          </button>
          <button 
            onClick={onLogout} 
            className="h-8 px-3 text-[10px] tracking-[0.1em] text-dark-gray hover:text-black hover:shadow-md hover:scale-105 transition-all uppercase font-medium"
          >
            LOGOUT
          </button>
        </div>
      </div>

      {/* Search Section */}
      <form onSubmit={handleSearch} className="mb-12 flex gap-2 items-end">
        <div className="flex-1">
          <Input 
            placeholder="SEARCH BY NAME OR URL" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-center placeholder:text-gray-300"
            noMargin
          />
        </div>
        <Button 
          type="submit" 
          className="px-8 whitespace-nowrap"
        >
          SEARCH
        </Button>
      </form>

      {/* Results Section */}
      <div className="space-y-6">
        {hasSearched && results.length > 0 && (
          results.map((item) => (
            <div key={item.id} className="p-6 border border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] transition-all relative group">
              <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-4">
                <div className="flex flex-col">
                  <h3 className="text-sm font-black tracking-tight">{item.nickname}</h3>
                  <span className="text-[9px] text-gray-400 font-mono tracking-tighter truncate max-w-[200px] mt-1">{item.url}</span>
                </div>
                <Button 
                  variant="action" 
                  onClick={() => handleDelete(item.id, item.nickname)}
                  className="h-7 px-3 text-[9px] border-none"
                >
                  DELETE
                </Button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-dark-gray font-bold tracking-widest mb-0.5">ID</span>
                    <span className="text-sm font-medium">{item.accountId}</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(item.accountId)} 
                    className="p-2 border border-transparent hover:border-black hover:bg-black hover:text-white transition-all"
                  >
                    <CopyIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-2 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-dark-gray font-bold tracking-widest mb-0.5">PASSWORD</span>
                    <span className="text-sm font-mono tracking-[0.3em] text-gray-300">••••••••</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(item.accountPassword)} 
                    className="p-2 border border-transparent hover:border-black hover:bg-black hover:text-white transition-all"
                  >
                    <CopyIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}

        {hasSearched && results.length === 0 && (
          <div className="text-center py-20 border border-dashed border-gray-200 bg-gray-50">
            <p className="text-[11px] uppercase tracking-[0.2em] text-dark-gray font-bold">
              {searchQuery === '' ? 'NO RECORDS FOUND' : 'NO MATCHING RECORDS'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
