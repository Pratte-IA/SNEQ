import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrailById } from '@/data/trails';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, Calendar, Users, BookOpen } from 'lucide-react';

export default function TrailDetail() {
  const { trailId } = useParams<{ trailId: string }>();
  const navigate = useNavigate();
  const trail = trailId ? getTrailById(trailId) : undefined;

  if (!trail) {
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

  const handleEnterTrail = () => {
    if (trail.subTrails && trail.subTrails.length > 0) {
      navigate(`/app/fe/trilha/${trail.id}/escolher`);
    } else {
      navigate(`/app/fe/trilha/${trail.id}/compromisso`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <button
          onClick={() => navigate('/app/fe')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Voltar</span>
        </button>
        <h1 className="font-serif text-2xl text-primary font-semibold">
          {trail.name}
        </h1>
      </header>

      {/* Content */}
      <main className="px-6 pb-32 space-y-6 max-w-lg mx-auto">
        {/* Quick Info */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full">
            <Calendar className="w-4 h-4" />
            {trail.duration}
          </span>
          <span className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full">
            <Clock className="w-4 h-4" />
            {trail.dailyTime}
          </span>
        </div>

        {/* What it is */}
        <section className="sneq-card">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="font-medium text-foreground">O que é essa trilha</h2>
          </div>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {trail.whatItIs}
          </p>
        </section>

        {/* For Whom */}
        <section className="sneq-card">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-5 h-5 text-olive" />
            <h2 className="font-medium text-foreground">Para quem é</h2>
          </div>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {trail.forWhom}
          </p>
        </section>

        {/* What it is NOT */}
        <section className="sneq-card bg-muted/30">
          <h2 className="font-medium text-foreground mb-3">O que ela NÃO é</h2>
          <p className="text-foreground/70 text-sm leading-relaxed">
            {trail.whatItIsNot}
          </p>
        </section>

        {/* Commitment Level */}
        <section className="sneq-card border-primary/20 bg-primary/5">
          <h2 className="font-medium text-primary mb-2">Nível de compromisso</h2>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {trail.commitmentLevel}
          </p>
        </section>

        {/* CTA */}
        <div className="pt-4">
          <Button
            onClick={handleEnterTrail}
            className="w-full sneq-button-primary h-14 text-base"
          >
            Entrar nessa trilha
          </Button>
        </div>
      </main>
    </div>
  );
}
