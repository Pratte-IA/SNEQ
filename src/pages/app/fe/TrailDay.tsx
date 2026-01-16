import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrailById, getSubTrailById, TrailDay as TrailDayType } from '@/data/trails';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Lightbulb, Heart, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function TrailDay() {
  const { trailId, subTrailId, dayNumber } = useParams<{ 
    trailId: string; 
    subTrailId?: string;
    dayNumber: string;
  }>();
  const navigate = useNavigate();
  
  const [showFullText, setShowFullText] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  const trail = trailId ? getTrailById(trailId) : undefined;
  const subTrail = trailId && subTrailId ? getSubTrailById(trailId, subTrailId) : undefined;
  
  const dayNum = parseInt(dayNumber || '1', 10);
  const days = subTrail?.days || trail?.days || [];
  const currentDay: TrailDayType | undefined = days.find(d => d.day === dayNum);
  const totalDays = days.length;
  const trailName = subTrail?.name || trail?.name || 'Trilha';

  if (!trail || !currentDay) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Conteúdo não encontrado</p>
          <Button variant="outline" onClick={() => navigate('/app/fe')}>
            Voltar às trilhas
          </Button>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    setCompleted(true);
    // TODO: Save progress to backend
  };

  const backPath = subTrailId 
    ? `/app/fe/trilha/${trailId}/${subTrailId}/compromisso`
    : `/app/fe/trilha/${trailId}/compromisso`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-4 px-6">
        <button
          onClick={() => navigate('/app/fe')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Trilhas</span>
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {trailName}
            </p>
            <h1 className="font-serif text-xl text-primary font-semibold">
              Dia {dayNum}
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-muted-foreground">
              {dayNum} de {totalDays}
            </span>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-6 mb-6">
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${(dayNum / totalDays) * 100}%` }}
          />
        </div>
      </div>

      {/* Content */}
      <main className="px-6 pb-32 space-y-6 max-w-lg mx-auto">
        {/* Day Title */}
        <h2 className="font-serif text-2xl text-foreground font-medium text-center">
          {currentDay.title}
        </h2>

        {/* 1. Reading */}
        <section className="sneq-card">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h3 className="font-medium text-foreground">Leitura</h3>
          </div>
          <p className="text-sm text-primary font-medium mb-2">
            {currentDay.reading.reference}
          </p>
          <p className="font-serif text-foreground/90 italic leading-relaxed">
            {currentDay.reading.excerpt}
          </p>
          
          {currentDay.reading.fullText && (
            <div className="mt-3">
              <button
                onClick={() => setShowFullText(!showFullText)}
                className="flex items-center gap-1 text-sm text-primary hover:underline"
              >
                {showFullText ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    Recolher texto
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    Ler texto completo
                  </>
                )}
              </button>
              {showFullText && (
                <p className="mt-3 text-sm text-foreground/80 leading-relaxed border-l-2 border-primary/30 pl-4">
                  {currentDay.reading.fullText}
                </p>
              )}
            </div>
          )}
        </section>

        {/* 2. Understanding */}
        <section className="sneq-card bg-muted/30">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-accent" />
            <h3 className="font-medium text-foreground">Compreensão Guiada</h3>
          </div>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {currentDay.understanding}
          </p>
        </section>

        {/* 3. Prayer */}
        <section className="sneq-card bg-primary/5 border-primary/20">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-primary" />
            <h3 className="font-medium text-foreground">Oração</h3>
          </div>
          <p className="font-serif text-foreground/90 italic leading-relaxed">
            {currentDay.prayer}
          </p>
        </section>

        {/* 4. Practical Invite */}
        <section className="sneq-card bg-olive/10 border-olive/20">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-olive" />
            <h3 className="font-medium text-foreground">Convite Prático</h3>
          </div>
          <p className="text-foreground/80 text-sm leading-relaxed">
            {currentDay.practicalInvite}
          </p>
        </section>

        {/* 5. Action Button */}
        <div className="pt-4">
          {completed ? (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full text-primary">
                <Heart className="w-5 h-5 fill-current" />
                <span className="font-medium">Você caminhou hoje 🤍</span>
              </div>
              {dayNum < totalDays && (
                <p className="text-sm text-muted-foreground mt-4">
                  Volte amanhã para o dia {dayNum + 1}
                </p>
              )}
              {dayNum === totalDays && (
                <div className="mt-6 p-4 sneq-card bg-accent/10 border-accent/20">
                  <p className="font-serif text-foreground text-center">
                    🎉 Parabéns! Você completou esta trilha.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <Button
              onClick={handleComplete}
              className="w-full sneq-button-primary h-14 text-base"
            >
              <Heart className="w-5 h-5 mr-2" />
              Hoje eu caminhei
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
