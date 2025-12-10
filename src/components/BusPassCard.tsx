import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, Bus, Calendar, MapPin, User, CheckCircle, AlertCircle } from 'lucide-react';
import html2canvas from 'html2canvas';
import { Button } from './ui/button';
import { BusPass, StudentProfile, formatDate, isPassValid } from '@/utils/storage';
import { toast } from '@/hooks/use-toast';

interface BusPassCardProps {
  pass: BusPass;
  profile: StudentProfile;
}

const BusPassCard = ({ pass, profile }: BusPassCardProps) => {
  const passRef = useRef<HTMLDivElement>(null);
  const valid = isPassValid(pass);

  const handleDownload = async () => {
    if (!passRef.current) return;

    try {
      const canvas = await html2canvas(passRef.current, {
        scale: 2,
        backgroundColor: null,
        logging: false,
      });

      const link = document.createElement('a');
      link.download = `bus-pass-${pass.passId}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      toast({
        title: "Pass Downloaded",
        description: "Your bus pass has been saved as an image.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Could not download the pass. Please try again.",
        variant: "destructive",
      });
    }
  };

  const qrData = JSON.stringify({
    passId: pass.passId,
    studentId: profile.id,
    name: profile.name,
    from: pass.from,
    to: pass.to,
    validUntil: pass.validUntil,
  });

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        ref={passRef}
        className="w-full max-w-sm rounded-2xl overflow-hidden shadow-xl animate-scale-in"
      >
        {/* Header */}
        <div className="gradient-pass p-4 text-primary-foreground">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Bus className="h-6 w-6" />
              <span className="font-bold text-lg">StudentPass</span>
            </div>
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              valid ? 'bg-success/20 text-success-foreground' : 'bg-destructive/20 text-destructive-foreground'
            }`}>
              {valid ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
              {valid ? 'VALID' : 'EXPIRED'}
            </div>
          </div>
          <p className="text-sm opacity-80">Digital Bus Pass</p>
        </div>

        {/* Body */}
        <div className="bg-card p-4">
          {/* Student Info */}
          <div className="flex items-center gap-4 mb-4 pb-4 border-b border-border">
            <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-primary shadow-md">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <User className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>
            <div>
              <h3 className="font-bold text-foreground">{profile.name}</h3>
              <p className="text-sm text-muted-foreground">{profile.collegeName}</p>
              <p className="text-xs text-muted-foreground">{profile.course} - Year {profile.year}</p>
            </div>
          </div>

          {/* Route Info */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <div className="w-0.5 h-8 bg-border"></div>
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
            </div>
            <div className="flex-1">
              <div className="mb-2">
                <p className="text-xs text-muted-foreground">FROM</p>
                <p className="font-medium text-foreground">{pass.from}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">TO</p>
                <p className="font-medium text-foreground">{pass.to}</p>
              </div>
            </div>
          </div>

          {/* Validity */}
          <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-muted rounded-xl">
            <div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Valid From
              </p>
              <p className="font-medium text-sm text-foreground">{formatDate(pass.validFrom)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Valid Until
              </p>
              <p className="font-medium text-sm text-foreground">{formatDate(pass.validUntil)}</p>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center p-4 bg-background rounded-xl border border-border">
            <QRCodeSVG
              value={qrData}
              size={120}
              level="H"
              includeMargin={false}
              className="rounded-lg"
            />
            <p className="mt-2 text-xs font-mono text-muted-foreground">{pass.passId}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-muted px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground">
            {pass.duration === 'monthly' ? 'Monthly' : 'Quarterly'} Pass • Scan QR to verify
          </p>
        </div>
      </div>

      <Button
        onClick={handleDownload}
        variant="gradient"
        size="lg"
        className="gap-2"
      >
        <Download className="h-5 w-5" />
        Download Pass
      </Button>
    </div>
  );
};

export default BusPassCard;
