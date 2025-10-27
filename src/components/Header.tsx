// Header dyal dashboard
// Fih search bar w notifications w theme toggle
import { Bell, Menu } from 'lucide-react';
import SearchBar from './SearchBar';
import { ThemeToggle } from './theme-toggle';
import logo from '@/assets/logo.png';

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ setSidebarOpen }: HeaderProps) {
  return (
    <div className="flex h-16 bg-card shadow-sm border-b border-border">
      {/* Button bach nfet7o sidebar f mobile */}
      <button
        className="px-4 border-r border-border text-muted-foreground hover:text-foreground lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu className="h-6 w-6" />
      </button>
      
      <div className="flex-1 px-4 flex justify-between items-center">
        {/* Logo f header - visible f desktop */}
        <div className="hidden lg:flex items-center mr-4">
          <img src={logo} alt="FlashLearn" className="h-10 w-auto" />
        </div>
        
        {/* Search Bar - hadi l component li 3mlna */}
        <div className="flex-1 flex max-w-2xl">
          <SearchBar />
        </div>
        
        {/* Actions - notifications w icons w theme toggle */}
        <div className="ml-4 flex items-center gap-2">
          {/* Theme toggle button - bach nbedlo dark/light mode */}
          <ThemeToggle />
          
          <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors relative">
            <Bell className="h-5 w-5" />
            {/* Badge dyal notifications */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </button>
        </div>
      </div>
    </div>
  );
}
