
import React, { useState, useCallback } from 'react';
import { AuthState, Page, User } from './types';
import LoginPage from './frontend/pages/LoginPage';
import SignupPage from './frontend/pages/SignupPage';
import Dashboard from './frontend/pages/Dashboard';
import AddCredentialPage from './frontend/pages/AddCredentialPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LOGIN);
  const [auth, setAuth] = useState<AuthState>({ user: null, isAuthenticated: false });

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
  }, []);

  const onLoginSuccess = useCallback((user: User) => {
    setAuth({ user, isAuthenticated: true });
    navigate(Page.DASHBOARD);
  }, [navigate]);

  const onLogout = useCallback(() => {
    setAuth({ user: null, isAuthenticated: false });
    navigate(Page.LOGIN);
  }, [navigate]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.LOGIN:
        return <LoginPage onLogin={onLoginSuccess} onNavigateSignup={() => navigate(Page.SIGNUP)} />;
      case Page.SIGNUP:
        return <SignupPage onSignupSuccess={() => navigate(Page.LOGIN)} onNavigateLogin={() => navigate(Page.LOGIN)} />;
      case Page.DASHBOARD:
        return <Dashboard user={auth.user} onLogout={onLogout} onNavigateAdd={() => navigate(Page.ADD_CREDENTIAL)} />;
      case Page.ADD_CREDENTIAL:
        return <AddCredentialPage user={auth.user} onBack={() => navigate(Page.DASHBOARD)} />;
      default:
        return <LoginPage onLogin={onLoginSuccess} onNavigateSignup={() => navigate(Page.SIGNUP)} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-white selection:bg-black selection:text-white">
      <main className="w-full max-w-lg px-8 py-16 flex flex-col items-center">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
