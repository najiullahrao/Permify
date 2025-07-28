import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      let data = {};
      try {
        data = await res.json();
      } catch {
        // If response is empty or not JSON, data stays as {}
      }
      if (!res.ok) throw new Error((data as any).message || 'Signup failed');
      navigate('/login');
    } catch (err: any) {
      setError(err.message || 'Signup failed');
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSignup} className="form">
        <h2>Signup</h2>
        {error && <div className="error">{error}</div>}
        <input
          type="text"
          placeholder="Name"
          className="input"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="input"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="input"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="button secondary"
        >
          Signup
        </button>
      </form>
    </div>
  );
};

export default SignupPage; 