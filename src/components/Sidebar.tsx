// Sidebar dyal navigation
// Fih menu dyal dashboard w kolchi
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Calendar, 
  UserCheck, 
  DoorOpen, 
  Users, 
  CreditCard,
  Target,
  LogOut,
  X
} from 'lucide-react';
import { ROUTES } from '@/utils/constants';
import logo from '@/assets/logo.png';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation items - les pages li 3ndna
  const navigation = [
    { name: 'Dashboard', path: ROUTES.DASHBOARD, icon: Home },
    { name: 'Formations', path: ROUTES.FORMATIONS, icon: BookOpen },
    { name: 'Sessions', path: ROUTES.SESSIONS, icon: Calendar },
    { name: 'Formateurs', path: ROUTES.FORMATEURS, icon: UserCheck },
    { name: 'Salles', path: ROUTES.SALLES, icon: DoorOpen },
    { name: 'Inscriptions', path: ROUTES.INSCRIPTIONS, icon: Users },
    { name: 'Paiements', path: ROUTES.PAIEMENTS, icon: CreditCard },
    { name: 'CRM', path: ROUTES.CRM, icon: Target },
  ];

  // Function bach nkherjou (logout)
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate(ROUTES.LOGIN);
  };

  // Check ila page active
  const isActive = (path: string) => location.pathname === path;

  // Sidebar mobile
  const MobileSidebar = () => (
    <>
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-foreground/50" 
            onClick={() => setSidebarOpen(false)} 
          />
          
          {/* Sidebar content */}
          <div className="relative flex flex-col max-w-xs w-full bg-sidebar h-full">
            {/* Header m3a logo */}
            <div className="flex items-center justify-between px-4 pt-5 pb-4">
              <div className="flex items-center gap-3">
                <img src={logo} alt="FlashLearn" className="h-10 w-auto" />
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }}
                    className={`w-full text-left flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive(item.path)
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                    }`}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </button>
                );
              })}
            </nav>

            {/* Footer m3a logout */}
            <div className="border-t border-sidebar-border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-sidebar-foreground">Admin</div>
                  <div className="text-xs text-muted-foreground">admin@flashlearn.ma</div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent rounded-lg transition-colors"
                  title="Se déconnecter"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  // Sidebar desktop
  const DesktopSidebar = () => (
    <div className="hidden lg:flex lg:flex-shrink-0">
      <div className="flex flex-col w-64 bg-sidebar border-r border-sidebar-border">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 pt-5 pb-4">
          <img src={logo} alt="FlashLearn" className="h-10 w-auto" />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full text-left flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  isActive(item.path)
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-sidebar-foreground">Admin</div>
              <div className="text-xs text-muted-foreground">admin@flashlearn.ma</div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent rounded-lg transition-colors"
              title="Se déconnecter"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <MobileSidebar />
      <DesktopSidebar />
    </>
  );
}
