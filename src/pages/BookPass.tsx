import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Ticket, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import Header from '@/components/Header';
import LoadingSpinner from '@/components/LoadingSpinner';
import { toast } from '@/hooks/use-toast';
import { 
  getProfile, 
  saveBusPass, 
  generatePassId, 
  generateId, 
  calculateValidity,
  BusPass 
} from '@/utils/storage';
import { residentialAreas, colleges } from '@/utils/busData';

const BookPass = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [duration, setDuration] = useState<'monthly' | 'quarterly'>('monthly');

  const profile = getProfile();

  useEffect(() => {
    if (!profile) {
      navigate('/profile');
    }
  }, [profile, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!from || !to) {
      toast({
        title: "Validation Error",
        description: "Please select both pickup and drop locations.",
        variant: "destructive",
      });
      return;
    }

    if (from === to) {
      toast({
        title: "Invalid Route",
        description: "Pickup and drop locations cannot be the same.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    const validity = calculateValidity(duration);

    const pass: BusPass = {
      id: generateId(),
      passId: generatePassId(),
      studentId: profile!.id,
      from,
      to,
      duration,
      validFrom: validity.from,
      validUntil: validity.until,
      createdAt: new Date().toISOString(),
    };

    saveBusPass(pass);
    setLoading(false);

    toast({
      title: "Pass Generated!",
      description: "Your digital bus pass is ready.",
    });

    navigate('/my-pass');
  };

  if (loading) {
    return <LoadingSpinner message="Generating your pass..." />;
  }

  const prices = {
    monthly: 500,
    quarterly: 1350,
  };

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

          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-lg animate-fade-in">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Ticket className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Book Your Pass
              </h1>
              <p className="text-muted-foreground">
                Select your route and duration
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Route Selection */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Pickup Location
                  </Label>
                  <Select value={from} onValueChange={setFrom}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your area" />
                    </SelectTrigger>
                    <SelectContent>
                      {residentialAreas.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {from && to && (
                  <div className="flex items-center justify-center py-2">
                    <div className="flex items-center gap-2 px-4 py-2 bg-accent rounded-full">
                      <span className="text-sm font-medium text-accent-foreground">{from}</span>
                      <ArrowRight className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium text-accent-foreground">{to}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-secondary" />
                    College / Institution
                  </Label>
                  <Select value={to} onValueChange={setTo}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your college" />
                    </SelectTrigger>
                    <SelectContent>
                      {colleges.map((loc) => (
                        <SelectItem key={loc} value={loc}>
                          {loc}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Duration Selection */}
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  Pass Duration
                </Label>
                <RadioGroup
                  value={duration}
                  onValueChange={(value) => setDuration(value as 'monthly' | 'quarterly')}
                  className="grid grid-cols-2 gap-4"
                >
                  <label
                    htmlFor="monthly"
                    className={`relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      duration === 'monthly'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <RadioGroupItem value="monthly" id="monthly" className="sr-only" />
                    <span className="text-2xl font-bold text-foreground">₹{prices.monthly}</span>
                    <span className="text-sm text-muted-foreground">Monthly</span>
                    <span className="text-xs text-muted-foreground mt-1">1 Month</span>
                  </label>

                  <label
                    htmlFor="quarterly"
                    className={`relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      duration === 'quarterly'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <RadioGroupItem value="quarterly" id="quarterly" className="sr-only" />
                    <div className="absolute -top-2 -right-2 px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-full font-medium">
                      Save 10%
                    </div>
                    <span className="text-2xl font-bold text-foreground">₹{prices.quarterly}</span>
                    <span className="text-sm text-muted-foreground">Quarterly</span>
                    <span className="text-xs text-muted-foreground mt-1">3 Months</span>
                  </label>
                </RadioGroup>
              </div>

              {/* Summary */}
              {from && to && (
                <div className="bg-muted rounded-xl p-4 space-y-2">
                  <h3 className="font-semibold text-foreground">Order Summary</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Route</span>
                    <span className="text-foreground">{from} → {to}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Duration</span>
                    <span className="text-foreground capitalize">{duration}</span>
                  </div>
                  <div className="border-t border-border my-2"></div>
                  <div className="flex justify-between font-semibold">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">₹{prices[duration]}</span>
                  </div>
                </div>
              )}

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full gap-2"
                disabled={!from || !to}
              >
                <Ticket className="h-5 w-5" />
                Generate Pass
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                * This is a demo. No actual payment is required.
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookPass;
