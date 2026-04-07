import { Outlet, Link, useNavigate, useLocation } from 'react-router';
import { Car, User, LogOut, Menu, X } from 'lucide-react';
import { store } from '../../store/mockData';
import { useState } from 'react';

export function RootLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = store.getCurrentUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    store.logout();
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  if (isAuthPage) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary rounded-lg p-2">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span className="font-semibold text-foreground">ParkEasy</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden md:flex items-center gap-6">
              {currentUser ? (
                <>
                  <Link
                    to="/dashboard"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    My Bookings
                  </Link>
                  {currentUser.isAdmin && (
                    <Link
                      to="/admin"
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <div className="flex items-center gap-3 pl-4 border-l border-border">
                    <div className="flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      <span className="text-sm">{currentUser.name}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90 transition-opacity"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </nav>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <nav className="flex flex-col gap-3">
                {currentUser ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                    >
                      My Bookings
                    </Link>
                    {currentUser.isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="px-4 py-2 text-foreground hover:bg-secondary rounded-lg transition-colors"
                      >
                        Admin Panel
                      </Link>
                    )}
                    <div className="px-4 py-2 flex items-center gap-2 border-t border-border pt-3">
                      <User className="w-5 h-5 text-primary" />
                      <span className="text-sm">{currentUser.name}</span>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="mx-4 flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-muted transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-4 py-2 hover:bg-secondary rounded-lg transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileMenuOpen(false)}
                      className="mx-4 px-4 py-2 rounded-lg bg-primary text-white hover:opacity-90 transition-opacity text-center"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </nav>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary rounded-lg p-2">
                  <Car className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold">ParkEasy</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Find and book parking slots instantly. Safe, secure, and convenient.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <Link to="/search" className="hover:text-primary transition-colors">Search Parking</Link>
                <Link to="/dashboard" className="hover:text-primary transition-colors">My Bookings</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Contact</h4>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Email: support@parkeasy.com</p>
                <p>Phone: +1 234 567 8900</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
            © 2026 ParkEasy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
