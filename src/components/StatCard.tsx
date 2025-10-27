// Stat Card - component dyal statistics li kaydher f dashboard
// Kaywrrina number kbir m3a icon w description
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export default function StatCard({ title, value, description, icon: Icon, trend }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
            <Icon className="h-6 w-6 text-accent-foreground" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <p className="text-3xl font-bold text-foreground">{value}</p>
        
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        
        {trend && (
          <div className="flex items-center gap-1">
            <span className={`text-sm font-medium ${
              trend.isPositive ? 'text-success' : 'text-destructive'
            }`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
            <span className="text-xs text-muted-foreground">vs mois dernier</span>
          </div>
        )}
      </div>
    </div>
  );
}
