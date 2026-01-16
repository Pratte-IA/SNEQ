import React from 'react';
import { useNavigate } from 'react-router-dom';
import { trails } from '@/data/trails';
import { BookOpenIcon } from '@/components/icons/SneqIcons';
import { Clock, Calendar } from 'lucide-react';

export default function TrailList() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <h1 className="font-serif text-3xl text-primary font-semibold text-center">
          Trilhas de Fé
        </h1>
        <p className="text-center text-muted-foreground text-sm mt-2 max-w-xs mx-auto">
          Caminhos de formação com início, meio e fim. Escolha o seu.
        </p>
      </header>

      {/* Trail Cards */}
      <main className="px-6 pb-32 space-y-4 max-w-lg mx-auto">
        {trails.map((trail) => (
          <button
            key={trail.id}
            onClick={() => navigate(`/app/fe/trilha/${trail.id}`)}
            className="w-full text-left sneq-card hover:ring-2 hover:ring-primary/20 transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpenIcon className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-serif text-lg font-medium text-foreground mb-1">
                  {trail.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {trail.description}
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {trail.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {trail.dailyTime}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-border">
              <span className="text-sm text-primary font-medium">
                Conhecer trilha →
              </span>
            </div>
          </button>
        ))}
      </main>
    </div>
  );
}
