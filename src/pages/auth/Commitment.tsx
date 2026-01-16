import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HeartIcon, CheckIcon } from '@/components/icons/SneqIcons';

export default function Commitment() {
  const navigate = useNavigate();
  const [commitments, setCommitments] = useState({
    isWoman: false,
    isMarried: false,
    isCatholic: false,
  });

  const handleToggle = (key: keyof typeof commitments) => {
    setCommitments(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const allChecked = commitments.isWoman && commitments.isMarried && commitments.isCatholic;

  const handleContinue = () => {
    if (allChecked) {
      navigate('/auth/context');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-secondary/20 mb-4">
            <HeartIcon className="w-7 h-7 text-secondary" filled />
          </div>
          <h1 className="font-serif text-2xl md:text-3xl text-foreground font-semibold mb-3">
            Compromisso de Pertencimento
          </h1>
        </div>

        {/* Message */}
        <div className="sneq-card mb-8">
          <p className="sneq-text-spiritual text-center text-primary/90">
            "O SNEQ é um espaço exclusivo para mulheres católicas casadas. 
            Aqui partilhamos fé, vida e fragilidades em segurança."
          </p>
        </div>

        {/* Checkboxes */}
        <div className="space-y-4 mb-8">
          <CommitmentCheckbox
            checked={commitments.isWoman}
            onChange={() => handleToggle('isWoman')}
            label="Sou mulher"
          />
          <CommitmentCheckbox
            checked={commitments.isMarried}
            onChange={() => handleToggle('isMarried')}
            label="Sou casada"
          />
          <CommitmentCheckbox
            checked={commitments.isCatholic}
            onChange={() => handleToggle('isCatholic')}
            label="Sou católica"
          />
        </div>

        {/* Warning when not all checked */}
        {!allChecked && (
          <p className="text-center text-sm text-muted-foreground mb-6">
            Todos os itens precisam ser marcados para continuar.
          </p>
        )}

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          disabled={!allChecked}
          className="w-full"
          size="lg"
        >
          Continuar
        </Button>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Este compromisso é uma declaração de pertencimento à comunidade. 
          Respeitamos sua privacidade.
        </p>
      </div>
    </div>
  );
}

function CommitmentCheckbox({ 
  checked, 
  onChange, 
  label 
}: { 
  checked: boolean; 
  onChange: () => void; 
  label: string 
}) {
  return (
    <button
      onClick={onChange}
      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 ${
        checked 
          ? 'border-primary bg-primary/5' 
          : 'border-border bg-card hover:border-primary/30'
      }`}
    >
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-200 ${
        checked 
          ? 'bg-primary' 
          : 'border-2 border-muted-foreground/30'
      }`}>
        {checked && <CheckIcon className="w-4 h-4 text-primary-foreground" />}
      </div>
      <span className={`font-medium ${checked ? 'text-primary' : 'text-foreground'}`}>
        {label}
      </span>
    </button>
  );
}
