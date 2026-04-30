import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser'));

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }}>
      <h2>Welcome to Dashboard</h2>
      {user && (
        <h3>Hello, {user.name} ({user.email}) 👋</h3>
      )}
      
      <p>This is a protected page. Only logged-in users can see it.</p>
      
      <button 
        onClick={handleLogout}
        style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', marginTop: '20px' }}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;