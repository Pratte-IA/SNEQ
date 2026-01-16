import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrailById } from '@/data/trails';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';

export default function TrailSubSelect() {
  const { trailId } = useParams<{ trailId: string }>();
  const navigate = useNavigate();
  const trail = trailId ? getTrailById(trailId) : undefined;

  if (!trail || !trail.subTrails) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Trilha não encontrada</p>
          <Button variant="outline" onClick={() => navigate('/app/fe')}>
            Voltar às trilhas
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <button
          onClick={() => navigate(`/app/fe/trilha/${trail.id}`)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Voltar</span>
        </button>
        <h1 className="font-serif text-2xl text-primary font-semibold">
          {trail.name}
        </h1>
        <p className="text-muted-foreground text-sm mt-2">
          Escolha por onde começar
        </p>
      </header>

      {/* Sub-trail Cards */}
      <main className="px-6 pb-32 space-y-4 max-w-lg mx-auto">
        {trail.subTrails.map((subTrail) => (
          <button
            key={subTrail.id}
            onClick={() => navigate(`/app/fe/trilha/${trail.id}/${subTrail.id}/compromisso`)}
            className="w-full text-left sneq-card hover:ring-2 hover:ring-primary/20 transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <h2 className="font-serif text-lg font-medium text-foreground mb-1">
                  {subTrail.name}
                </h2>
                <p className="text-sm text-muted-foreground mb-2">
                  {subTrail.description}
                </p>
                <span className="text-xs text-muted-foreground">
                  {subTrail.duration}
                </span>
              </div>
            </div>
          </button>
        ))}
      </main>
    </div>
  );
}
