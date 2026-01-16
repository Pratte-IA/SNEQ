import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { HeartIcon, XIcon, PlayIcon, CrossIcon } from '@/components/icons/SneqIcons';

// Daily content simulation
const todayContent = {
  date: new Date().toLocaleDateString('pt-BR', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long' 
  }),
  word: {
    title: "Palavra do Dia",
    text: "Deus não espera que você dê conta de tudo. Ele espera que você volte para Ele, como filha que é.",
    reference: "Lucas 15:20"
  },
  audio: {
    title: "Oração do Dia",
    duration: "4 min",
    description: "Um momento de silêncio e entrega"
  },
  practice: {
    title: "Para Hoje",
    text: "Olhe para o céu por 30 segundos. Respire. Lembre-se: você não está sozinha."
  }
};

export default function Hoje() {
  const [marked, setMarked] = useState<'tried' | 'not-today' | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6 text-center">
        <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
          {todayContent.date}
        </p>
        <h1 className="font-serif text-3xl text-primary font-semibold">
          Hoje
        </h1>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-8 space-y-6 max-w-lg mx-auto">
        {/* Palavra do Dia */}
        <section className="sneq-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CrossIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-medium text-foreground">{todayContent.word.title}</h2>
              <p className="text-xs text-muted-foreground">{todayContent.word.reference}</p>
            </div>
          </div>
          <p className="sneq-text-spiritual text-primary/90 leading-relaxed">
            "{todayContent.word.text}"
          </p>
        </section>

        {/* Áudio de Oração */}
        <section 
          className="sneq-card animate-fade-in" 
          style={{ animationDelay: '0.2s' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isPlaying 
                    ? 'bg-secondary text-secondary-foreground' 
                    : 'bg-primary/10 text-primary hover:bg-primary/20'
                }`}
              >
                <PlayIcon className="w-5 h-5 ml-0.5" />
              </button>
              <div>
                <h2 className="font-medium text-foreground">{todayContent.audio.title}</h2>
                <p className="text-xs text-muted-foreground">{todayContent.audio.duration} • {todayContent.audio.description}</p>
              </div>
            </div>
          </div>
          
          {/* Audio progress bar simulation */}
          {isPlaying && (
            <div className="mt-4 bg-muted rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full w-1/3 rounded-full animate-pulse-soft" />
            </div>
          )}
        </section>

        {/* Prática do Dia */}
        <section 
          className="sneq-card bg-accent/10 border border-accent/20 animate-fade-in" 
          style={{ animationDelay: '0.3s' }}
        >
          <h2 className="font-medium text-foreground mb-3">{todayContent.practice.title}</h2>
          <p className="text-foreground/80 leading-relaxed">
            {todayContent.practice.text}
          </p>
        </section>

        {/* Action Buttons */}
        <div className="pt-4 space-y-3 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {!marked ? (
            <>
              <Button
                onClick={() => setMarked('tried')}
                className="w-full gap-2"
                size="lg"
              >
                <HeartIcon className="w-5 h-5" />
                Hoje eu tentei
              </Button>
              <Button
                onClick={() => setMarked('not-today')}
                variant="soft"
                className="w-full gap-2"
                size="lg"
              >
                Hoje não deu
              </Button>
            </>
          ) : (
            <div className="text-center py-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                marked === 'tried' ? 'bg-olive/20' : 'bg-muted'
              }`}>
                {marked === 'tried' ? (
                  <HeartIcon className="w-8 h-8 text-olive" filled />
                ) : (
                  <XIcon className="w-8 h-8 text-muted-foreground" />
                )}
              </div>
              <p className="font-serif text-xl text-foreground">
                {marked === 'tried' 
                  ? 'Deus viu sua tentativa. Isso basta.' 
                  : 'Tudo bem. Amanhã é um novo dia.'}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {marked === 'tried'
                  ? 'Obrigada por estar aqui.'
                  : 'Estamos com você.'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
