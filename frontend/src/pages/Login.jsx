import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import API from '../api/axios';
import './Login.css';

const Login = () => {
  const nav = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (event) => {
    event.preventDefault();

    setError('');

    try {
      const result = await API.post('/auth/login', {
        email,
        password
      });

      // Save JWT token
      localStorage.setItem('token', result.data.token);

      // Save user details
      localStorage.setItem('user', JSON.stringify(result.data.user));

      // Go to dashboard
      nav('/dashboard');

    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <section className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p>Login to continue your journey</p>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleLogin} autoComplete="off">

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />

          <button type="submit">Login</button>

          <Link to="/register">
            Don't have an account? Register
          </Link>

        </form>
      </div>
    </section>
  );
};

export default Login;