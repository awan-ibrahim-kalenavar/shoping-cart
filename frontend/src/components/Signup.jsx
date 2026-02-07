import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, UserPlus, Loader2 } from 'lucide-react';
import { users } from '../api';
import toast from 'react-hot-toast';

export default function Signup({ onSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      window.alert('Please enter username and password.');
      return;
    }
    if (password.length < 4) {
      window.alert('Password must be at least 4 characters.');
      return;
    }
    setLoading(true);
    try {
      await users.create({ username: username.trim(), password });
      const { data } = await users.login({ username: username.trim(), password });
      localStorage.setItem('token', data.token);
      toast.success('Account created! Welcome.');
      onSignup();
    } catch (err) {
      if (err.response?.status === 400 && err.response?.data?.error?.includes('already exists')) {
        window.alert('Username already exists. Try another or sign in.');
      } else {
        window.alert(err.response?.data?.error || 'Sign up failed. Try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 via-white to-surface-100 px-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-500 text-white shadow-card mb-4">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-display font-bold text-surface-900">Create account</h1>
          <p className="text-surface-600 mt-1">Join us and start shopping</p>
        </div>
        <form onSubmit={handleSubmit} className="card p-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-2">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              placeholder="Choose a username"
              autoComplete="username"
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              placeholder="Choose a password (min 4 characters)"
              autoComplete="new-password"
              disabled={loading}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3 text-base gap-2"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <UserPlus className="w-5 h-5" />
            )}
            {loading ? 'Creating account…' : 'Sign up'}
          </button>
          <p className="text-center text-sm text-surface-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-brand-500 hover:text-brand-600">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
