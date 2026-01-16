import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { SparklesIcon } from '@/components/icons/SneqIcons';
import { useAuth } from '@/contexts/AuthContext';

export default function Context() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [answers, setAnswers] = useState({
    reason: '',
    expectation: '',
  });

  const handleSubmit = () => {
    // Get signup data from localStorage
    const signupData = JSON.parse(localStorage.getItem('sneq_signup_data') || '{}');
    
    // Create user and login
    login({
      id: Date.now().toString(),
      name: signupData.name || 'Usuária',
      email: signupData.email || '',
      commitmentDate: new Date(),
      contextAnswers: answers,
    });

    // Clear temporary data
    localStorage.removeItem('sneq_signup_data');
    
    // Navigate to main app
    navigate('/app');
  };

  const canContinue = answers.reason.trim().length > 10 || answers.expectation.trim().length > 10;

  return (
    <div className="min-h-screen bg-background flex flex-col px-6 py-12">
      <div className="w-full max-w-lg mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/20 mb-4">
            <SparklesIcon className="w-7 h-7 text-accent" />
          </div>
          <h1 className="font-serif text-2xl md:text-3xl text-foreground font-semibold mb-3">
            Conte um pouco sobre você
          </h1>
          <p className="text-muted-foreground">
            Queremos te conhecer melhor para te acolher da melhor forma.
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              O que te fez procurar um espaço como esse?
            </label>
            <textarea
              value={answers.reason}
              onChange={(e) => setAnswers({ ...answers, reason: e.target.value })}
              className="sneq-input min-h-[120px] resize-none"
              placeholder="Pode ser breve, o que vier ao coração..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              O que você espera viver aqui?
            </label>
            <textarea
              value={answers.expectation}
              onChange={(e) => setAnswers({ ...answers, expectation: e.target.value })}
              className="sneq-input min-h-[120px] resize-none"
              placeholder="Suas expectativas, sonhos, necessidades..."
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleSubmit}
            className="w-full"
            size="lg"
          >
            Entrar no SNEQ
          </Button>
          
          <Button
            onClick={handleSubmit}
            variant="ghost"
            className="w-full text-muted-foreground"
          >
            Responder depois
          </Button>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Suas respostas são privadas e não serão compartilhadas publicamente.
        </p>
      </div>
    </div>
  );
}
