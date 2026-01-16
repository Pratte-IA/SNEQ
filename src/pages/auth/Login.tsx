import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CrossIcon } from '@/components/icons/SneqIcons';
import { useAuth } from '@/contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login - in production this would validate against a backend
    login({
      id: '1',
      name: 'Maria',
      email: formData.email,
      commitmentDate: new Date(),
    });
    navigate('/app');
  };

  const isValid = formData.email.trim() && formData.password.length >= 6;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <CrossIcon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-3xl text-primary font-semibold">SNEQ</h1>
          <p className="text-muted-foreground mt-2 text-sm">Bem-vinda de volta</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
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
              placeholder="Sua senha"
            />
          </div>

          <Button
            type="submit"
            disabled={!isValid}
            className="w-full"
            size="lg"
          >
            Entrar
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Ainda não faz parte?{' '}
          <button
            onClick={() => navigate('/auth/signup')}
            className="text-primary font-medium hover:underline"
          >
            Criar conta
          </button>
        </p>
      </div>
    </div>
  );
}
