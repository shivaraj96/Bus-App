import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bus, ArrowRight, Shield, Ticket, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getProfile } from '@/utils/storage';

const Index = () => {
  const navigate = useNavigate();
  const profile = getProfile();

  useEffect(() => {
    if (profile) {
      navigate('/dashboard');
    }
  }, [profile, navigate]);

  const features = [
    {
      icon: Ticket,
      title: 'Digital Pass',
      description: 'Get your bus pass instantly with QR code verification',
    },
    {
      icon: Shield,
      title: 'Secure Storage',
      description: 'Your data is safely stored on your device',
    },
    {
      icon: Clock,
      title: 'Quick Access',
      description: 'Access your pass anytime, anywhere offline',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-5"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        
        <div className="container relative py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent rounded-full mb-6">
              <Bus className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-accent-foreground">Student Bus Pass System</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-6 leading-tight">
              Your Digital
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Bus Pass</span>
              Made Simple
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Create your student profile, book your bus pass, and travel hassle-free with our digital pass system.
            </p>
            
            <Button
              onClick={() => navigate('/profile')}
              variant="hero"
              className="gap-3"
            >
              Get Started
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Experience the convenience of digital bus passes designed for students
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 shadow-md">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="container pb-20">
        <div className="bg-card rounded-3xl p-8 md:p-12 border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="relative max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to go digital?
            </h2>
            <p className="text-muted-foreground mb-6">
              Create your profile now and get your digital bus pass in minutes. No paperwork, no waiting in lines.
            </p>
            <Button
              onClick={() => navigate('/profile')}
              variant="gradient"
              size="lg"
              className="gap-2"
            >
              Create Profile
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="p-2 rounded-xl gradient-primary">
              <Bus className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">StudentPass</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 StudentPass. All data stored locally on your device.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
