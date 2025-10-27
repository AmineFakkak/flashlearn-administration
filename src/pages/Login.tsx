// Page dyal login m3a design zwin w modern
// Kayst3ml shadcn Card component
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { DEMO_CREDENTIALS, ROUTES } from '@/utils/constants';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import logo from '@/assets/logo.png';

export default function Login() {
  // States dyal form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  // Function dyal submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulation dyal API call
    setTimeout(() => {
      // Check ila les credentials s7a7
      const isValid = 
        (email === DEMO_CREDENTIALS.username || email === DEMO_CREDENTIALS.email) &&
        password === DEMO_CREDENTIALS.password;

      if (isValid) {
        // Success - nregistriw f localStorage w nredi7o l dashboard
        toast.success('Connexion réussie! Redirection...');
        localStorage.setItem('isAuthenticated', 'true');
        setTimeout(() => navigate(ROUTES.DASHBOARD), 1000);
      } else {
        // Error - identifiants machi s7a7
        toast.error('Identifiant ou mot de passe incorrect.');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Card dyal login m3a shadcn */}
        <Card className="border-2 shadow-xl">
          <CardHeader className="space-y-4 flex flex-col items-center text-center pb-4">
            {/* Logo FlashLearn */}
            <img src={logo} alt="FlashLearn" className="h-20 w-auto" />
            
            {/* Title w subtitle */}
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold">
                FlashLearn Admin
              </CardTitle>
              <CardDescription className="text-sm">
                Plateforme d'administration interne pour gérer vos formations
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input m3a icon */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@gmail.com"
                    required
                    disabled={isLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Password Input m3a icon */}
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mot de passe"
                    required
                    disabled={isLoading}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Sign In Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Connexion...
                  </div>
                ) : (
                  'Se connecter'
                )}
              </Button>

              {/* Info box m3a credentials dyal test */}
              <div className="rounded-lg border bg-muted/50 p-4 text-sm">
                <p className="font-semibold mb-2 text-foreground">Identifiants de test:</p>
                <div className="space-y-1 text-muted-foreground">
                  <p className="font-mono text-xs">{DEMO_CREDENTIALS.username} ou {DEMO_CREDENTIALS.email}</p>
                  <p className="font-mono text-xs">Mot de passe: {DEMO_CREDENTIALS.password}</p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
