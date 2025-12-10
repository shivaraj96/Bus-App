import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, MapPin, User, Edit, CreditCard, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import { getProfile, getBusPass, formatDate, isPassValid, StudentProfile, BusPass } from '@/utils/storage';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [pass, setPass] = useState<BusPass | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedProfile = getProfile();
    const storedPass = getBusPass();
    
    if (!storedProfile) {
      navigate('/profile');
      return;
    }

    setProfile(storedProfile);
    setPass(storedPass);
    setLoading(false);
  }, [navigate]);

  if (loading || !profile) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  const hasValidPass = pass && isPassValid(pass);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Welcome Card */}
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 animate-fade-in">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden border-4 border-primary shadow-lg">
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <User className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
              </div>
              
              <div className="text-center md:text-left flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                  Welcome, {profile.name.split(' ')[0]}! 👋
                </h1>
                <p className="text-muted-foreground mb-2">
                  {profile.collegeName}
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 text-sm">
                  <span className="px-3 py-1 bg-accent rounded-full text-accent-foreground">
                    {profile.course}
                  </span>
                  <span className="px-3 py-1 bg-muted rounded-full text-muted-foreground">
                    Year {profile.year}
                  </span>
                </div>
              </div>

              <Link to="/profile">
                <Button variant="outline" size="sm" className="gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Profile
                </Button>
              </Link>
            </div>
          </div>

          {/* Active Pass Card */}
          {pass && (
            <div className={`rounded-2xl border p-6 animate-slide-up ${
              hasValidPass 
                ? 'bg-success/5 border-success/30' 
                : 'bg-destructive/5 border-destructive/30'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${hasValidPass ? 'bg-success/10' : 'bg-destructive/10'}`}>
                    <CreditCard className={`h-6 w-6 ${hasValidPass ? 'text-success' : 'text-destructive'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">Active Bus Pass</h3>
                      {hasValidPass ? (
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-success/20 text-success rounded-full">
                          <CheckCircle className="h-3 w-3" /> Valid
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-destructive/20 text-destructive rounded-full">
                          <AlertCircle className="h-3 w-3" /> Expired
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {pass.from} → {pass.to}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                    <Calendar className="h-3 w-3" /> Valid until
                  </p>
                  <p className="font-medium text-foreground">{formatDate(pass.validUntil)}</p>
                </div>
              </div>
              <Link to="/my-pass" className="block mt-4">
                <Button variant={hasValidPass ? "success" : "outline"} className="w-full gap-2">
                  View Pass
                </Button>
              </Link>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/book-pass" className="block">
              <Button
                variant="card"
                className="w-full h-auto py-8 flex flex-col items-center gap-4 group"
              >
                <div className="p-4 rounded-2xl gradient-primary shadow-lg group-hover:shadow-glow transition-shadow">
                  <Ticket className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="text-center">
                  <h2 className="text-xl font-bold text-foreground mb-1">Book Pass</h2>
                  <p className="text-sm text-muted-foreground">
                    {pass ? 'Renew or get a new pass' : 'Get your digital bus pass'}
                  </p>
                </div>
              </Button>
            </Link>

            <Link to="/buses" className="block">
              <Button
                variant="card"
                className="w-full h-auto py-8 flex flex-col items-center gap-4 group"
              >
                <div className="p-4 rounded-2xl bg-secondary shadow-lg group-hover:shadow-lg transition-shadow">
                  <MapPin className="h-10 w-10 text-secondary-foreground" />
                </div>
                <div className="text-center">
                  <h2 className="text-xl font-bold text-foreground mb-1">Available Buses</h2>
                  <p className="text-sm text-muted-foreground">
                    View routes and schedules
                  </p>
                </div>
              </Button>
            </Link>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Student ID', value: profile.id },
              { label: 'Phone', value: profile.phoneNumber },
              { label: 'Age', value: `${profile.age} years` },
              { label: 'Member Since', value: new Date(profile.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
            ].map((item, index) => (
              <div
                key={item.label}
                className="bg-card rounded-xl border border-border p-4 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
                <p className="font-semibold text-foreground truncate">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
