import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>Welcome</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          className="button"
          onClick={() => navigate('/login')}
        >
          Login
        </button>
        <button
          className="button secondary"
          onClick={() => navigate('/signup')}
        >
          Signup
        </button>
      </div>
    </div>
  );
};

export default LandingPage; 