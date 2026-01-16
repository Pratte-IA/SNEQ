import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SunIcon, UsersIcon, BookOpenIcon, FlagIcon, UserIcon } from '@/components/icons/SneqIcons';

const tabs = [
  { id: 'hoje', label: 'Hoje', icon: SunIcon, path: '/app' },
  { id: 'comunidade', label: 'Caminhar', icon: UsersIcon, path: '/app/comunidade' },
  { id: 'fe', label: 'Fé', icon: BookOpenIcon, path: '/app/fe' },
  { id: 'desafios', label: 'Desafios', icon: FlagIcon, path: '/app/desafios' },
  { id: 'perfil', label: 'Perfil', icon: UserIcon, path: '/app/perfil' },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => {
    if (path === '/app') {
      return location.pathname === '/app';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex items-center justify-around py-2 pb-safe max-w-lg mx-auto">
        {tabs.map((tab) => {
          const active = isActive(tab.path);
          const Icon = tab.icon;
          
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                active 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-6 h-6 transition-transform duration-200 ${active ? 'scale-110' : ''}`} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
