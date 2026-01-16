import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { HeartIcon, MessageCircleIcon } from '@/components/icons/SneqIcons';

const subTabs = [
  { id: 'apresente', label: 'Apresente-se' },
  { id: 'testemunhos', label: 'Testemunhos' },
  { id: 'dia-a-dia', label: 'Dia a Dia' },
];

// Sample data with auto-generated summaries
const presentations = [
  {
    id: '1',
    name: 'Ana Clara',
    autoSummary: 'Cuidando do casamento, mãe de dois filhos.',
    customIntro: 'Procurava um lugar onde pudesse ser eu mesma, sem máscaras. Onde minhas fragilidades fossem acolhidas.',
    date: 'Há 2 dias',
    reactions: { welcome: 12, praying: 8, together: 15 }
  },
  {
    id: '2',
    name: 'Juliana',
    autoSummary: 'Recém-casada, aprendendo a vida a dois.',
    customIntro: 'Quero crescer na fé junto com meu casamento.',
    date: 'Há 5 dias',
    reactions: { welcome: 23, praying: 11, together: 19 }
  },
  {
    id: '3',
    name: 'Maria Fernanda',
    autoSummary: 'Em fase de reorganizar a vida, casada há mais de 10 anos.',
    customIntro: '',
    date: 'Há 1 semana',
    reactions: { welcome: 18, praying: 14, together: 22 }
  },
];

const dayPosts = [
  {
    id: '1',
    name: 'Fernanda',
    autoSummary: 'Aprendendo a viver a maternidade, mãe de três ou mais filhos.',
    caption: 'Hoje nem Maria dava conta sem reclamar. Eu reclamei, mas venci.',
    date: 'Há 3 horas',
    reactions: { understand: 45, laugh: 32, pray: 8, strong: 21 }
  },
  {
    id: '2',
    name: 'Camila',
    autoSummary: 'Cuidando do casamento, mãe de um filho.',
    caption: 'Café frio pela terceira vez. Mas o sorriso do meu filho valeu.',
    date: 'Há 6 horas',
    reactions: { understand: 67, laugh: 12, pray: 5, strong: 38 }
  },
];

export default function Comunidade() {
  const [activeTab, setActiveTab] = useState('apresente');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="pt-12 pb-4 px-6">
        <h1 className="font-serif text-3xl text-primary font-semibold text-center">
          Caminhar Juntas
        </h1>
        <p className="text-center text-muted-foreground text-sm mt-2">
          Comunidade segura e acolhedora
        </p>
      </header>

      {/* Sub-tabs */}
      <div className="px-6 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {subTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="px-6 pb-8 max-w-lg mx-auto">
        {activeTab === 'apresente' && (
          <div className="space-y-4">
            <div className="sneq-card bg-primary/5 border border-primary/10 mb-6">
              <p className="text-sm text-foreground/80 text-center mb-2">
                Este é o rito de chegada. Apresente-se e seja acolhida pela comunidade.
              </p>
              <p className="text-xs text-muted-foreground text-center italic mb-4">
                Se quiser escrever algo, escreva. Se não, tudo bem. Seu resumo já diz muito.
              </p>
              <Button className="w-full" size="lg">
                Me apresentar
              </Button>
            </div>

            {presentations.map((post) => (
              <PresentationCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {activeTab === 'testemunhos' && (
          <div className="text-center py-12">
            <MessageCircleIcon className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-muted-foreground">
              Testemunhos de fé serão compartilhados aqui.
            </p>
            <Button className="mt-6">
              Compartilhar testemunho
            </Button>
          </div>
        )}

        {activeTab === 'dia-a-dia' && (
          <div className="space-y-4">
            <div className="sneq-card bg-pillar-alma-light/30 border border-pillar-alma/20 mb-6">
              <p className="text-sm text-foreground/80 text-center">
                Compartilhe uma foto real do seu dia, com humor e leveza.
              </p>
              <Button variant="alma" className="w-full mt-4" size="lg">
                Compartilhar meu dia
              </Button>
            </div>

            {dayPosts.map((post) => (
              <DayPostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function PresentationCard({ post }: { post: typeof presentations[0] }) {
  return (
    <div className="sneq-card animate-fade-in">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-serif font-semibold">
          {post.name[0]}
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground">{post.name}</h3>
          <p className="text-xs text-muted-foreground italic">{post.autoSummary}</p>
        </div>
        <span className="text-xs text-muted-foreground">{post.date}</span>
      </div>
      
      {post.customIntro && (
        <p className="text-foreground/80 text-sm leading-relaxed mb-4">
          {post.customIntro}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button variant="reaction" size="reaction">
          🤍 Bem-vinda · {post.reactions.welcome}
        </Button>
        <Button variant="reaction" size="reaction">
          🙏 Rezando · {post.reactions.praying}
        </Button>
        <Button variant="reaction" size="reaction">
          💕 Juntas · {post.reactions.together}
        </Button>
      </div>
    </div>
  );
}

function DayPostCard({ post }: { post: typeof dayPosts[0] }) {
  return (
    <div className="sneq-card animate-fade-in">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-olive/20 flex items-center justify-center text-olive font-serif font-semibold">
          {post.name[0]}
        </div>
        <div className="flex-1">
          <h3 className="font-medium text-foreground">{post.name}</h3>
          <p className="text-xs text-muted-foreground italic">{post.autoSummary}</p>
        </div>
        <span className="text-xs text-muted-foreground">{post.date}</span>
      </div>

      {/* Placeholder for image */}
      <div className="aspect-square bg-muted rounded-xl mb-4 flex items-center justify-center">
        <span className="text-muted-foreground text-sm">📷 Foto do dia</span>
      </div>
      
      <p className="font-serif text-lg text-foreground/90 italic mb-4">
        "{post.caption}"
      </p>

      <div className="flex flex-wrap gap-2">
        <Button variant="reaction" size="reaction">
          🤍 Te entendo · {post.reactions.understand}
        </Button>
        <Button variant="reaction" size="reaction">
          😂 Ri aqui · {post.reactions.laugh}
        </Button>
        <Button variant="reaction" size="reaction">
          🙏 Rezei · {post.reactions.pray}
        </Button>
        <Button variant="reaction" size="reaction">
          💪 Seguimos · {post.reactions.strong}
        </Button>
      </div>
    </div>
  );
}
