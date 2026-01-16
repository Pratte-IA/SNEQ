import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CrossIcon, HeartIcon, UsersIcon, BookOpenIcon } from '@/components/icons/SneqIcons';

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center max-w-md animate-fade-in">
          {/* Logo */}
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
            <CrossIcon className="w-10 h-10 text-primary" />
          </div>

          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl text-primary font-semibold mb-3">
            SNEQ
          </h1>
          <p className="font-serif text-xl text-foreground/80 italic mb-2">
            Se Não Eu, Quem?
          </p>
          <p className="text-muted-foreground mb-8">
            Uma comunidade de mulheres católicas casadas
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            <FeatureItem icon={HeartIcon} label="Acolhimento" />
            <FeatureItem icon={UsersIcon} label="Comunidade" />
            <FeatureItem icon={BookOpenIcon} label="Fé Viva" />
          </div>

          {/* Quote */}
          <blockquote className="sneq-text-spiritual text-primary/80 mb-10">
            "Aqui partilhamos fé, vida e fragilidades em segurança."
          </blockquote>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => navigate('/auth/signup')}
              className="w-full"
              size="xl"
            >
              Fazer parte
            </Button>
            <Button
              onClick={() => navigate('/auth/login')}
              variant="outline"
              className="w-full"
              size="lg"
            >
              Já tenho conta
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-6 text-center">
        <p className="text-xs text-muted-foreground">
          Comunidade fechada e protegida<br />
          Exclusivo para mulheres católicas casadas
        </p>
      </footer>
    </div>
  );
}

function FeatureItem({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string }>; label: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
        <Icon className="w-6 h-6 text-accent" />
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}
