import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import ItemList from './components/ItemList.jsx';
import Navbar from './components/Navbar.jsx';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function PublicOnly({ children }) {
  const token = localStorage.getItem('token');
  if (token) return <Navigate to="/items" replace />;
  return children;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setUser(!!localStorage.getItem('token'));
    setMounted(true);
  }, []);

  const onLogin = () => setUser(true);
  const onLogout = () => {
    setUser(false);
    localStorage.removeItem('token');
  };

  if (!mounted) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif' }}>
        Loading…
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={user ? '/items' : '/login'} replace />} />
        <Route
          path="/login"
          element={
            <PublicOnly>
              <Login onLogin={onLogin} />
            </PublicOnly>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicOnly>
              <Signup onSignup={onLogin} />
            </PublicOnly>
          }
        />
        <Route
          path="/items"
          element={
            <ProtectedRoute>
              <Navbar onLogout={onLogout} />
              <ItemList />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
