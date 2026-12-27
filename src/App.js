
import React, { useState } from 'react';
import LoginPage from './LoginPage';
import Signup from './Signup';

function App() {
  const [currentPage, setCurrentPage] = useState('login');

  return (
    <div>
      {currentPage === 'login' ? (
        <LoginPage
          onSignupClick={() => setCurrentPage('signup')}
        />
      ) : (
        <Signup
          onLoginClick={() => setCurrentPage('login')}
        />
      )}
    </div>
  );
}

export default App;
