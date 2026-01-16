import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FlagIcon, HeartIcon, CheckIcon } from '@/components/icons/SneqIcons';

const currentChallenge = {
  name: "Cansadas, mas Ainda Aqui",
  description: "Um desafio de 30 dias para devolver fôlego, diminuir cobrança e sair do modo sobrevivência.",
  duration: "30 dias",
  day: 7,
  totalDays: 30,
  participants: 234,
  todayAction: {
    title: "Ação do Dia 7",
    content: "Hoje, permita-se 5 minutos de silêncio absoluto. Sem celular. Sem tarefas. Apenas você e o que vier ao coração.",
    reflection: "Não é sobre fazer certo. É sobre tentar."
  }
};

const availableChallenges = [
  {
    id: '2',
    name: "Rezando em Família",
    description: "Pequenas orações para transformar a rotina familiar",
    duration: "21 dias",
    participants: 156,
    status: 'available'
  },
  {
    id: '3',
    name: "Silêncio Interior",
    description: "Aprendendo a ouvir Deus no barulho do dia a dia",
    duration: "14 dias",
    participants: 89,
    status: 'upcoming'
  }
];

export default function Desafios() {
  const [todayDone, setTodayDone] = useState(false);

  const progressPercentage = (currentChallenge.day / currentChallenge.totalDays) * 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <h1 className="font-serif text-3xl text-primary font-semibold text-center">
          Desafios
        </h1>
        <p className="text-center text-muted-foreground text-sm mt-2">
          Subcomunidades de 30 dias
        </p>
      </header>

      <main className="px-6 pb-8 max-w-lg mx-auto space-y-6">
        {/* Current Challenge */}
        <section className="sneq-card bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <FlagIcon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="font-serif text-xl text-primary font-semibold">
                {currentChallenge.name}
              </h2>
              <p className="text-xs text-muted-foreground">
                {currentChallenge.participants} mulheres participando
              </p>
            </div>
          </div>

          <p className="text-sm text-foreground/80 mb-4">
            {currentChallenge.description}
          </p>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">Dia {currentChallenge.day} de {currentChallenge.totalDays}</span>
              <span className="text-primary font-medium">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Today's Action */}
          <div className="bg-card rounded-xl p-4 mb-4">
            <h3 className="font-medium text-foreground mb-2">
              {currentChallenge.todayAction.title}
            </h3>
            <p className="text-foreground/80 text-sm leading-relaxed mb-3">
              {currentChallenge.todayAction.content}
            </p>
            <p className="font-serif italic text-sm text-muted-foreground">
              {currentChallenge.todayAction.reflection}
            </p>
          </div>

          {/* Action Buttons */}
          {!todayDone ? (
            <div className="space-y-2">
              <Button 
                onClick={() => setTodayDone(true)} 
                className="w-full gap-2"
                size="lg"
              >
                <HeartIcon className="w-5 h-5" />
                Tentei hoje
              </Button>
              <Button 
                variant="soft" 
                className="w-full"
              >
                Hoje não deu
              </Button>
            </div>
          ) : (
            <div className="text-center py-4 bg-olive/10 rounded-xl">
              <CheckIcon className="w-8 h-8 text-olive mx-auto mb-2" />
              <p className="font-medium text-olive">Registrado!</p>
              <p className="text-sm text-muted-foreground">Deus viu sua tentativa.</p>
            </div>
          )}
        </section>

        {/* Evaluations Notice */}
        <div className="sneq-card bg-accent/10 border border-accent/20">
          <h3 className="font-medium text-foreground mb-2">📊 Avaliações</h3>
          <p className="text-sm text-foreground/80">
            No dia 15 e no dia 30, você receberá um momento de reflexão sobre como está se sentindo.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Próxima avaliação em 8 dias
          </p>
        </div>

        {/* Other Challenges */}
        <section>
          <h3 className="font-serif text-xl text-foreground font-semibold mb-4">
            Outros Desafios
          </h3>
          <div className="space-y-3">
            {availableChallenges.map((challenge) => (
              <div key={challenge.id} className="sneq-card">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">{challenge.name}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {challenge.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {challenge.duration} • {challenge.participants} participantes
                    </p>
                  </div>
                </div>
                <Button 
                  variant={challenge.status === 'upcoming' ? 'soft' : 'outline'}
                  size="sm" 
                  className="mt-3"
                  disabled={challenge.status === 'upcoming'}
                >
                  {challenge.status === 'upcoming' ? 'Em breve' : 'Entrar'}
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Important Notice */}
        <div className="sneq-card border-l-4 border-l-secondary bg-secondary/5">
          <p className="text-sm text-foreground/80">
            <strong>Importante:</strong> Se ao final do desafio você não sentir melhora, 
            considere buscar ajuda profissional. O app não substitui terapia.
          </p>
        </div>
      </main>
    </div>
  );
}
