import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrailById, getSubTrailById } from '@/data/trails';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { ArrowLeft, Heart } from 'lucide-react';

export default function TrailCommitment() {
  const { trailId, subTrailId } = useParams<{ trailId: string; subTrailId?: string }>();
  const navigate = useNavigate();
  
  const trail = trailId ? getTrailById(trailId) : undefined;
  const subTrail = trailId && subTrailId ? getSubTrailById(trailId, subTrailId) : undefined;
  
  const [commitments, setCommitments] = useState({
    duration: false,
    noPressure: false,
    canLeave: false,
  });

  const allChecked = commitments.duration && commitments.noPressure && commitments.canLeave;
  
  const trailName = subTrail?.name || trail?.name || 'Trilha';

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

  const handleStart = () => {
    if (allChecked) {
      if (subTrailId) {
        navigate(`/app/fe/trilha/${trailId}/${subTrailId}/dia/1`);
      } else {
        navigate(`/app/fe/trilha/${trailId}/dia/1`);
      }
    }
  };

  const backPath = subTrailId 
    ? `/app/fe/trilha/${trailId}/escolher`
    : `/app/fe/trilha/${trailId}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <button
          onClick={() => navigate(backPath)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Voltar</span>
        </button>
      </header>

      {/* Content */}
      <main className="px-6 pb-32 max-w-lg mx-auto">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Heart className="w-8 h-8 text-primary" />
          </div>
        </div>

        {/* Title */}
        <h1 className="font-serif text-2xl text-primary font-semibold text-center mb-2">
          Compromisso Consciente
        </h1>
        <p className="text-center text-muted-foreground text-sm mb-8">
          Antes de começar "{trailName}"
        </p>

        {/* Commitments */}
        <div className="space-y-4 mb-8">
          <label className="flex items-start gap-4 p-4 sneq-card cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <Checkbox
              checked={commitments.duration}
              onCheckedChange={(checked) => 
                setCommitments(prev => ({ ...prev, duration: checked === true }))
              }
              className="mt-0.5"
            />
            <span className="text-foreground/90 text-sm leading-relaxed">
              Entendo que esta trilha é um caminho com duração definida
            </span>
          </label>

          <label className="flex items-start gap-4 p-4 sneq-card cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <Checkbox
              checked={commitments.noPressure}
              onCheckedChange={(checked) => 
                setCommitments(prev => ({ ...prev, noPressure: checked === true }))
              }
              className="mt-0.5"
            />
            <span className="text-foreground/90 text-sm leading-relaxed">
              Não preciso dar conta de tudo, apenas caminhar
            </span>
          </label>

          <label className="flex items-start gap-4 p-4 sneq-card cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <Checkbox
              checked={commitments.canLeave}
              onCheckedChange={(checked) => 
                setCommitments(prev => ({ ...prev, canLeave: checked === true }))
              }
              className="mt-0.5"
            />
            <span className="text-foreground/90 text-sm leading-relaxed">
              Posso sair se não for o meu momento
            </span>
          </label>
        </div>

        {/* Encouragement */}
        <p className="text-center text-muted-foreground text-sm italic mb-8">
          "Não é sobre perfeição. É sobre presença."
        </p>

        {/* CTA */}
        <Button
          onClick={handleStart}
          disabled={!allChecked}
          className="w-full sneq-button-primary h-14 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Começar trilha
        </Button>

        {!allChecked && (
          <p className="text-center text-muted-foreground text-xs mt-3">
            Marque os três compromissos para continuar
          </p>
        )}
      </main>
    </div>
  );
}
