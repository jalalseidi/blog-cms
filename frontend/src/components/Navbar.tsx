import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, PenSquare, User, LogOut, Menu, X, BookOpen, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, icon: Icon, children }: any) => (
    <Link
      to={to}
      onClick={() => setMobileMenuOpen(false)}
      className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
        isActive(to)
          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
          : 'text-gray-700 hover:bg-gray-100 hover:text-blue-600'
      }`}
    >
      {Icon && <Icon className="mr-2" size={20} />}
      <span className="font-medium">{children}</span>
    </Link>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg shadow-md group-hover:shadow-lg transition-shadow">
                <BookOpen className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Personal Blog
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <NavLink to="/" icon={Home}>Home</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/tags">Tags</NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink to="/admin/dashboard" icon={PenSquare}>Dashboard</NavLink>
                <NavLink to="/settings" icon={Settings}>Settings</NavLink>
                <button
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 text-white bg-gradient-to-r from-red-500 to-red-600 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <LogOut className="mr-2" size={20} />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center px-4 py-2 text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <User className="mr-2" size={20} />
                <span className="font-medium">Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-2">
            <NavLink to="/" icon={Home}>Home</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/tags">Tags</NavLink>
            
            {isAuthenticated ? (
              <>
                <NavLink to="/admin/dashboard" icon={PenSquare}>Dashboard</NavLink>
                <NavLink to="/settings" icon={Settings}>Settings</NavLink>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center px-3 py-2 text-white bg-gradient-to-r from-red-500 to-red-600 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200"
                >
                  <LogOut className="mr-2" size={20} />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center px-3 py-2 text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200"
              >
                <User className="mr-2" size={20} />
                <span className="font-medium">Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
