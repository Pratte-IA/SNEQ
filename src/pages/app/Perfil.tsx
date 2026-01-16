import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth, UserProfile } from '@/contexts/AuthContext';
import { UserIcon, AlertTriangleIcon } from '@/components/icons/SneqIcons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const brazilianStates = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 
  'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 
  'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

const childrenOptions = [
  { value: 'none', label: 'Não tenho filhos' },
  { value: '1', label: '1 filho' },
  { value: '2', label: '2 filhos' },
  { value: '3+', label: '3 ou mais filhos' },
];

const workRoutineOptions = [
  { value: 'home', label: 'Trabalho principalmente em casa' },
  { value: 'mixed', label: 'Trabalho parte do dia fora e parte em casa' },
  { value: 'outside', label: 'Trabalho a maior parte do dia fora' },
  { value: 'not-working', label: 'No momento, não estou trabalhando fora' },
];

const marriageTimeOptions = [
  { value: 'up-to-2', label: 'Até 2 anos' },
  { value: '3-to-5', label: '3 a 5 anos' },
  { value: '6-to-10', label: '6 a 10 anos' },
  { value: 'more-than-10', label: 'Mais de 10 anos' },
];

const lifePhaseOptions = [
  { value: 'newlywed', label: 'Recém-casada, aprendendo a vida a dois' },
  { value: 'motherhood', label: 'Aprendendo a viver a maternidade' },
  { value: 'marriage-care', label: 'Cuidar melhor do meu casamento' },
  { value: 'reorganizing', label: 'Cansada, precisando reorganizar a vida' },
  { value: 'deepening-faith', label: 'Aprofundar minha fé' },
];

export default function Perfil() {
  const navigate = useNavigate();
  const { user, logout, updateUser, generateUserSummary } = useAuth();
  
  const [profile, setProfile] = useState<UserProfile>(user?.profile || {});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user?.profile) {
      setProfile(user.profile);
    }
  }, [user?.profile]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = () => {
    updateUser({ profile });
    setIsEditing(false);
  };

  const handleProfileChange = (field: keyof UserProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const memberSince = user?.commitmentDate 
    ? new Date(user.commitmentDate).toLocaleDateString('pt-BR', { 
        month: 'long', 
        year: 'numeric' 
      })
    : 'Janeiro 2024';

  const autoSummary = generateUserSummary(profile);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-6 px-6">
        <h1 className="font-serif text-3xl text-primary font-semibold text-center">
          Meu Perfil
        </h1>
      </header>

      <main className="px-6 pb-8 max-w-lg mx-auto space-y-6">
        {/* Profile Card */}
        <section className="sneq-card text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <UserIcon className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-serif text-2xl text-foreground font-semibold">
            {user?.name || 'Usuária'}
          </h2>
          {autoSummary && (
            <p className="text-sm text-muted-foreground mt-1 italic">
              {autoSummary}
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-2">
            Membro desde {memberSince}
          </p>
        </section>

        {/* About You Section */}
        <section className="sneq-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-foreground">Sobre você</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            >
              {isEditing ? 'Salvar' : 'Editar'}
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground mb-6 italic">
            Essas informações ajudam a criar um ambiente mais humano e acolhedor.
            Você pode alterar tudo isso depois.
          </p>

          <div className="space-y-5">
            {/* Location */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground/80">Localização</label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Cidade"
                  value={profile.city || ''}
                  onChange={(e) => handleProfileChange('city', e.target.value)}
                  disabled={!isEditing}
                  className="sneq-input text-sm"
                />
                <Select
                  value={profile.state || ''}
                  onValueChange={(value) => handleProfileChange('state', value)}
                  disabled={!isEditing}
                >
                  <SelectTrigger className="sneq-input">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent>
                    {brazilianStates.map((state) => (
                      <SelectItem key={state} value={state}>{state}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Children */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground/80">Filhos</label>
              <Select
                value={profile.children || ''}
                onValueChange={(value) => handleProfileChange('children', value)}
                disabled={!isEditing}
              >
                <SelectTrigger className="sneq-input">
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent>
                  {childrenOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Work Routine */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground/80">Rotina de trabalho</label>
              <Select
                value={profile.workRoutine || ''}
                onValueChange={(value) => handleProfileChange('workRoutine', value)}
                disabled={!isEditing}
              >
                <SelectTrigger className="sneq-input">
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent>
                  {workRoutineOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Marriage Time */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground/80">Tempo de casamento</label>
              <Select
                value={profile.marriageTime || ''}
                onValueChange={(value) => handleProfileChange('marriageTime', value)}
                disabled={!isEditing}
              >
                <SelectTrigger className="sneq-input">
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent>
                  {marriageTimeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        {/* Life Phase Section */}
        <section className="sneq-card">
          <h3 className="font-medium text-foreground mb-2">Fase de vida</h3>
          <p className="text-sm text-muted-foreground mb-4">
            O que mais combina com o seu momento de vida hoje?
          </p>
          
          <div className="space-y-2">
            {lifePhaseOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => isEditing && handleProfileChange('lifePhase', option.value)}
                disabled={!isEditing}
                className={`w-full text-left p-3 rounded-xl transition-all duration-200 border ${
                  profile.lifePhase === option.value
                    ? 'bg-primary/10 border-primary/30 text-primary'
                    : 'bg-muted/30 border-transparent hover:bg-muted/50 text-foreground/80'
                } ${!isEditing ? 'cursor-default' : 'cursor-pointer'}`}
              >
                <span className="text-sm">{option.label}</span>
              </button>
            ))}
          </div>
          
          <p className="text-xs text-muted-foreground mt-4 italic text-center">
            Essa escolha não é fixa e pode ser alterada a qualquer momento.
          </p>
        </section>

        {/* Auto Summary Preview */}
        {autoSummary && (
          <section className="sneq-card bg-primary/5 border border-primary/10">
            <h3 className="font-medium text-foreground mb-2">Seu resumo na comunidade</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Esse texto aparece automaticamente para as outras mulheres:
            </p>
            <p className="font-serif text-lg text-primary italic">
              "{autoSummary}"
            </p>
          </section>
        )}

        {/* Custom Intro (optional) */}
        <section className="sneq-card">
          <h3 className="font-medium text-foreground mb-2">Algo mais que queira dizer?</h3>
          <p className="text-sm text-muted-foreground mb-3 italic">
            Se quiser escrever algo, escreva. Se não, tudo bem. Seu resumo já diz muito.
          </p>
          <textarea
            placeholder="Opcional: escreva algo sobre você..."
            value={profile.customIntro || ''}
            onChange={(e) => handleProfileChange('customIntro', e.target.value)}
            disabled={!isEditing}
            rows={3}
            className="sneq-input w-full resize-none text-sm"
          />
        </section>

        {/* Current Journey */}
        <section className="sneq-card">
          <h3 className="font-medium text-foreground mb-3">Caminho Atual</h3>
          <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
            <p className="font-serif text-lg text-primary">
              Cansadas, mas Ainda Aqui
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Dia 7 de 30
            </p>
          </div>
        </section>

        {/* Completed Challenges (Private) */}
        <section className="sneq-card">
          <h3 className="font-medium text-foreground mb-3">Desafios Vividos</h3>
          <p className="text-sm text-muted-foreground italic">
            Apenas você pode ver isso.
          </p>
          <div className="mt-3 space-y-2">
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-sm text-foreground">Primeiros Passos</p>
              <p className="text-xs text-muted-foreground">Concluído em Nov 2023</p>
            </div>
          </div>
        </section>

        {/* Settings */}
        <section className="sneq-card">
          <h3 className="font-medium text-foreground mb-4">Configurações</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-xl hover:bg-muted transition-colors">
              <span className="text-foreground">Notificações</span>
            </button>
            <button className="w-full text-left p-3 rounded-xl hover:bg-muted transition-colors">
              <span className="text-foreground">Privacidade</span>
            </button>
          </div>
        </section>

        {/* Report Button */}
        <section className="sneq-card bg-destructive/5 border border-destructive/10">
          <button className="w-full flex items-center gap-3 text-left">
            <AlertTriangleIcon className="w-5 h-5 text-destructive" />
            <div>
              <p className="font-medium text-foreground">Algo não parece certo</p>
              <p className="text-xs text-muted-foreground">
                Denuncie conteúdo ou comportamento inadequado
              </p>
            </div>
          </button>
        </section>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="soft"
          className="w-full"
        >
          Sair da conta
        </Button>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          SNEQ — Se Não Eu, Quem?<br />
          Uma comunidade de fé, amor e acolhimento.
        </p>
      </main>
    </div>
  );
}
