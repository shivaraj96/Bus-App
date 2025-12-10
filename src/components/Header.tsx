import { Link, useLocation } from 'react-router-dom';
import { Bus, User, Home, Ticket, MapPin, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { getProfile, deleteProfile } from '@/utils/storage';
import { toast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const profile = getProfile();

  const handleLogout = () => {
    deleteProfile();
    toast({
      title: "Logged Out",
      description: "Your profile has been cleared.",
    });
    navigate('/');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/book-pass', label: 'Book Pass', icon: Ticket },
    { path: '/buses', label: 'Buses', icon: MapPin },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to={profile ? '/dashboard' : '/'} className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl gradient-primary shadow-md group-hover:shadow-glow transition-shadow">
            <Bus className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg text-foreground hidden sm:inline">
            StudentPass
          </span>
        </Link>

        {profile && (
          <>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <Button
                      variant={isActive ? 'default' : 'ghost'}
                      size="sm"
                      className="gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link to="/profile">
                <Button variant="ghost" size="sm" className="gap-2">
                  <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-primary">
                    {profile.photo ? (
                      <img
                        src={profile.photo}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-muted flex items-center justify-center">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <span className="hidden sm:inline">{profile.name.split(' ')[0]}</span>
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Navigation */}
      {profile && (
        <nav className="md:hidden border-t border-border px-2 py-2 flex justify-around bg-card">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  className="flex-col h-auto py-2 px-3 gap-1"
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
};

export default Header;
