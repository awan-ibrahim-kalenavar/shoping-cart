import { Link } from 'react-router-dom';
import { ShoppingBag, LogOut } from 'lucide-react';
import { users } from '../api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Navbar({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await users.logout();
    } catch (_) {}
    onLogout();
    navigate('/login');
    toast.success('Logged out');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-surface-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link to="/items" className="flex items-center gap-2 text-surface-900 font-display font-bold">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-white">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <span>Shop</span>
        </Link>
        <button
          onClick={handleLogout}
          className="btn-secondary gap-2 py-2 text-sm"
          aria-label="Log out"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </header>
  );
}
