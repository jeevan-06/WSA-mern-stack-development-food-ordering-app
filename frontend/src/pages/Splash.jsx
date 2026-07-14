import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Splash.css';

const Splash = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();

  useEffect(() => {
    // We wait a bit to show the animation, then check auth status
    const timer = setTimeout(() => {
      // If AuthContext handles a `loading` state, we could wait for it, 
      // but assuming it's resolved fast or from localStorage for now.
      if (user) {
        navigate('/home');
      } else {
        navigate('/login');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [user, navigate]);

  return (
    <div className="splash-container">
      <div className="splash-content">
        <div className="logo-container">
          <div className="logo-icon">🍽️</div>
          <h1 className="logo-text">Pati<span>verse</span></h1>
        </div>
        
        <div className="loading-animation">
          <div className="dot"></div>
          <div className="dot"></div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
