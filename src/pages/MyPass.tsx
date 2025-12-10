import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Ticket, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import BusPassCard from '@/components/BusPassCard';
import { getProfile, getBusPass, deleteBusPass, StudentProfile, BusPass } from '@/utils/storage';
import { toast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const MyPass = () => {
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

  const handleDeletePass = () => {
    deleteBusPass();
    toast({
      title: "Pass Deleted",
      description: "Your bus pass has been removed.",
    });
    navigate('/dashboard');
  };

  if (loading) {
    return <LoadingSpinner message="Loading pass..." />;
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="max-w-xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>

          {pass ? (
            <div className="space-y-6">
              <BusPassCard pass={pass} profile={profile} />
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/book-pass">
                  <Button variant="outline" className="gap-2 w-full sm:w-auto">
                    <Ticket className="h-4 w-4" />
                    Book New Pass
                  </Button>
                </Link>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4" />
                      Delete Pass
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Bus Pass?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. Your current bus pass will be permanently deleted.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDeletePass} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
              <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
                <Ticket className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">No Active Pass</h2>
              <p className="text-muted-foreground mb-6">
                You haven't booked a bus pass yet. Get your digital pass now!
              </p>
              <Link to="/book-pass">
                <Button variant="gradient" size="lg" className="gap-2">
                  <Ticket className="h-5 w-5" />
                  Book Your Pass
                </Button>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyPass;
