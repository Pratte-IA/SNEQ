import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CrossIcon } from '@/components/icons/SneqIcons';

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Store temporary data and navigate to commitment
    localStorage.setItem('sneq_signup_data', JSON.stringify(formData));
    navigate('/auth/commitment');
  };

  const isValid = formData.name.trim() && formData.email.trim() && formData.password.length >= 6;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <CrossIcon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-3xl text-primary font-semibold">SNEQ</h1>
          <p className="text-muted-foreground mt-2 text-sm">Se Não Eu, Quem?</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Seu nome
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="sneq-input"
              placeholder="Como você gostaria de ser chamada?"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              E-mail
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="sneq-input"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Senha
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="sneq-input"
              placeholder="Mínimo 6 caracteres"
            />
          </div>

          <Button
            type="submit"
            disabled={!isValid}
            className="w-full"
            size="lg"
          >
            Continuar
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Já tem uma conta?{' '}
          <button
            onClick={() => navigate('/auth/login')}
            className="text-primary font-medium hover:underline"
          >
            Entrar
          </button>
        </p>
      </div>
    </div>
  );
}
