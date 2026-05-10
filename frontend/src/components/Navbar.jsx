import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiOutlineLogout, HiOutlineUser, HiOutlineClipboardList, HiOutlineHome } from 'react-icons/hi';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-brand">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">📋</span>
          <span className="logo-text">TaskFlow</span>
        </Link>
      </div>

      <div className="navbar-links">
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" className="nav-link" id="nav-dashboard">
              <HiOutlineHome size={18} />
              <span>Dashboard</span>
            </Link>
            <Link to="/tasks" className="nav-link" id="nav-tasks">
              <HiOutlineClipboardList size={18} />
              <span>Tasks</span>
            </Link>
            <div className="nav-user-section">
              <div className="nav-user-info">
                <HiOutlineUser size={18} />
                <span className="nav-username">{user?.name}</span>
                {isAdmin && <span className="admin-badge">Admin</span>}
              </div>
              <button
                className="btn btn-logout"
                onClick={handleLogout}
                id="btn-logout"
              >
                <HiOutlineLogout size={18} />
                <span>Logout</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link" id="nav-login">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary nav-btn" id="nav-register">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
