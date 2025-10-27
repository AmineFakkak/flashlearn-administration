// Dashboard Home - Page principale dyal admin
// Fih overview dyal kolchi: stats, recent activities, etc.
import DashboardLayout from '@/components/DashboardLayout';
import StatCard from '@/components/StatCard';
import { BookOpen, Users, Calendar, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  // Stats dyal dashboard - ghadi yjiw mn API f production
  const stats = [
    {
      title: 'Formations actives',
      value: 24,
      description: '3 nouvelles ce mois',
      icon: BookOpen,
      trend: { value: '12%', isPositive: true }
    },
    {
      title: 'Formateurs',
      value: 18,
      description: 'Tous qualifiés',
      icon: Users,
      trend: { value: '8%', isPositive: true }
    },
    {
      title: 'Sessions planifiées',
      value: 47,
      description: 'Pour ce mois',
      icon: Calendar,
      trend: { value: '15%', isPositive: true }
    },
    {
      title: 'Taux de satisfaction',
      value: '94%',
      description: 'Moyenne globale',
      icon: TrendingUp,
      trend: { value: '5%', isPositive: true }
    }
  ];

  // Recent activities - recent l activities li saro
  const recentActivities = [
    { id: 1, action: 'Nouvelle formation ajoutée', detail: 'React Avancé', time: 'Il y a 2h' },
    { id: 2, action: 'Session planifiée', detail: 'Python pour débutants', time: 'Il y a 5h' },
    { id: 3, action: 'Formateur ajouté', detail: 'Mohammed Alami', time: 'Hier' },
    { id: 4, action: 'Paiement reçu', detail: '2500 DH - Formation JS', time: 'Hier' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header dyal page */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Vue d'ensemble de votre plateforme FlashLearn
          </p>
        </div>

        {/* Stats Grid - 4 cards dyal statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>

        {/* Recent Activities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities Card */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">
              Activités récentes
            </h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div 
                  key={activity.id}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {activity.action}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.detail}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">
              Actions rapides
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary-hover transition-colors text-left">
                <BookOpen className="h-6 w-6 mb-2" />
                <p className="text-sm font-medium">Nouvelle formation</p>
              </button>
              <button className="p-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 transition-colors text-left">
                <Calendar className="h-6 w-6 mb-2" />
                <p className="text-sm font-medium">Planifier session</p>
              </button>
              <button className="p-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 transition-colors text-left">
                <Users className="h-6 w-6 mb-2" />
                <p className="text-sm font-medium">Ajouter formateur</p>
              </button>
              <button className="p-4 bg-accent text-accent-foreground rounded-lg hover:bg-accent/80 transition-colors text-left">
                <TrendingUp className="h-6 w-6 mb-2" />
                <p className="text-sm font-medium">Voir rapports</p>
              </button>
            </div>
          </div>
        </div>

        {/* Info banner */}
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold">!</span>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Bienvenue sur FlashLearn Admin
              </h3>
              <p className="text-sm text-muted-foreground">
                Cette plateforme vous permet de gérer l'ensemble de vos formations, sessions, formateurs et bien plus encore. 
                Explorez les différentes sections via le menu latéral.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
