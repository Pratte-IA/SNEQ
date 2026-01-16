export interface TrailDay {
  day: number;
  title: string;
  reading: {
    reference: string;
    excerpt: string;
    fullText?: string;
  };
  understanding: string;
  prayer: string;
  practicalInvite: string;
}

export interface Trail {
  id: string;
  name: string;
  description: string;
  duration: string;
  dailyTime: string;
  whatItIs: string;
  forWhom: string;
  whatItIsNot: string;
  commitmentLevel: string;
  days: TrailDay[];
  subTrails?: SubTrail[];
}

export interface SubTrail {
  id: string;
  name: string;
  description: string;
  duration: string;
  days: TrailDay[];
}

// Trilha 1 - A Bíblia em 365 Dias
const bible365Days: Trail = {
  id: 'biblia-365',
  name: 'A Bíblia em 365 Dias',
  description: 'Conheça toda a Bíblia em um ano, do Gênesis ao Apocalipse, de forma acessível e guiada.',
  duration: '365 dias',
  dailyTime: '10-15 minutos',
  whatItIs: 'Uma jornada completa pela Palavra de Deus, apresentando o Antigo Testamento, os Salmos, os livros de Sabedoria e o Novo Testamento de forma progressiva e acolhedora.',
  forWhom: 'Para quem deseja conhecer a Bíblia do início ao fim, mesmo sem nunca ter lido antes.',
  whatItIsNot: 'Não é um curso acadêmico. Não exige conhecimento prévio. Não é competição.',
  commitmentLevel: 'Compromisso leve: cerca de 10-15 minutos por dia, no seu ritmo.',
  days: [
    {
      day: 1,
      title: 'No princípio, Deus',
      reading: {
        reference: 'Gênesis 1, 1-31',
        excerpt: '"No princípio, Deus criou o céu e a terra. A terra estava sem forma e vazia..."',
        fullText: 'No princípio, Deus criou o céu e a terra. A terra estava sem forma e vazia, as trevas cobriam o abismo e o Espírito de Deus pairava sobre as águas. Deus disse: "Faça-se a luz!" E a luz foi feita. Deus viu que a luz era boa e separou a luz das trevas.'
      },
      understanding: 'Antes de tudo, existe Deus. Ele não foi criado — Ele simplesmente É. E a primeira coisa que Ele fez foi criar. Isso diz algo sobre quem Ele é: um Deus que gera vida, luz, beleza. Você existe porque Ele quis.',
      prayer: 'Senhor, obrigada por existir antes de mim. Obrigada por ter pensado em mim antes de eu pensar em Ti. Que eu aprenda a Te ver em tudo que foi criado. Amém.',
      practicalInvite: 'Hoje, olhe para algo da criação — o céu, uma planta, uma criança — e lembre: isso veio de Deus.'
    },
    {
      day: 2,
      title: 'A imagem de Deus',
      reading: {
        reference: 'Gênesis 2, 4-25',
        excerpt: '"O Senhor Deus formou o homem do pó da terra e soprou em suas narinas o sopro da vida..."',
      },
      understanding: 'Deus não apenas criou o ser humano — Ele soprou vida. Não somos um acidente. Somos imagem e semelhança do Criador. Isso muda tudo sobre como você se vê.',
      prayer: 'Pai, ajuda-me a lembrar que sou feita à Tua imagem. Que eu nunca me diminua, porque Tu me criaste com propósito. Amém.',
      practicalInvite: 'Olhe no espelho hoje e diga: "Sou imagem de Deus."'
    },
    {
      day: 3,
      title: 'A queda e a promessa',
      reading: {
        reference: 'Gênesis 3, 1-24',
        excerpt: '"A mulher viu que a árvore era boa para se comer, agradável aos olhos..."',
      },
      understanding: 'A primeira queda não foi só desobediência — foi desconfiança. O pecado original nasce de duvidar que Deus quer o nosso bem. Mas mesmo na queda, Deus já promete salvação.',
      prayer: 'Senhor, perdoa as vezes que desconfiei de Ti. Ajuda-me a crer que Teu plano é sempre melhor que o meu. Amém.',
      practicalInvite: 'Identifique uma área onde você desconfia de Deus. Entregue hoje em oração.'
    }
  ]
};

// Trilha 2 - Introdução à Fé Católica
const introFaith: Trail = {
  id: 'intro-fe-catolica',
  name: 'Introdução à Fé Católica',
  description: 'Entenda os fundamentos da fé católica de forma clara e acessível.',
  duration: '30 dias',
  dailyTime: '5-10 minutos',
  whatItIs: 'Um caminho para compreender o essencial da fé católica: quem é Deus, o que é a Igreja, os sacramentos, a oração e a vida cristã.',
  forWhom: 'Para quem está retornando à Igreja, para quem quer entender melhor o que acredita, ou para quem está começando.',
  whatItIsNot: 'Não é catequese formal. Não substitui a formação sacramental. Não é para debater — é para conhecer.',
  commitmentLevel: 'Leve: 5-10 minutos por dia, sem pressa.',
  days: [
    {
      day: 1,
      title: 'Deus existe — e te conhece',
      reading: {
        reference: 'Salmo 139, 1-18',
        excerpt: '"Senhor, Tu me sondas e me conheces. Sabes quando me sento e quando me levanto..."',
      },
      understanding: 'A fé católica começa aqui: Deus não é uma ideia distante. Ele é pessoa. Ele te conhece pelo nome, sabe o número dos seus cabelos, te viu antes de você nascer.',
      prayer: 'Senhor, obrigada por me conhecer mais do que eu mesma me conheço. Que eu aprenda a Te conhecer também. Amém.',
      practicalInvite: 'Reserve 2 minutos em silêncio. Diga: "Senhor, Tu me conheces."'
    },
    {
      day: 2,
      title: 'Deus é Pai, Filho e Espírito Santo',
      reading: {
        reference: 'Mateus 28, 19-20',
        excerpt: '"Batizai em nome do Pai, do Filho e do Espírito Santo..."',
      },
      understanding: 'A Trindade não é matemática — é relação. Deus é comunidade de amor. E nós fomos criados para viver nessa comunhão.',
      prayer: 'Pai, Filho e Espírito Santo, ensinai-me a viver em comunhão com Vós e com os outros. Amém.',
      practicalInvite: 'Faça o sinal da cruz devagar, pensando em cada Pessoa da Trindade.'
    },
    {
      day: 3,
      title: 'Jesus é Deus — e se fez homem',
      reading: {
        reference: 'João 1, 1-14',
        excerpt: '"E o Verbo se fez carne e habitou entre nós..."',
      },
      understanding: 'Jesus não é apenas um profeta ou mestre. Ele é Deus que quis morar entre nós. Isso muda tudo: Deus sabe o que é ser humano.',
      prayer: 'Jesus, obrigada por ter entrado na minha realidade. Tu sabes o que é cansaço, fome, lágrima. Fica comigo. Amém.',
      practicalInvite: 'Hoje, converse com Jesus como quem conversa com um amigo presente.'
    }
  ]
};

// Trilha 3 - História da Igreja
const churchHistory: Trail = {
  id: 'historia-igreja',
  name: 'História da Igreja',
  description: 'Compreenda a Igreja ao longo dos séculos e o porquê de seus ensinamentos.',
  duration: '60 dias',
  dailyTime: '8-12 minutos',
  whatItIs: 'Uma caminhada pela história de 2000 anos da Igreja Católica, mostrando como ela cresceu, enfrentou desafios e permaneceu fiel.',
  forWhom: 'Para quem quer entender de onde vem a Igreja e por que ela ensina o que ensina.',
  whatItIsNot: 'Não é aula de história acadêmica. Não ignora os erros — mas mostra a mão de Deus conduzindo.',
  commitmentLevel: 'Moderado: 8-12 minutos por dia.',
  days: [
    {
      day: 1,
      title: 'O nascimento da Igreja',
      reading: {
        reference: 'Atos dos Apóstolos 2, 1-13',
        excerpt: '"Todos ficaram cheios do Espírito Santo e começaram a falar em outras línguas..."',
      },
      understanding: 'A Igreja não foi fundada por decisão humana. Ela nasceu do Espírito Santo, em Pentecostes. Desde o início, era universal — pessoas de todas as nações entendiam a mensagem.',
      prayer: 'Espírito Santo, que nasceste na Igreja, renova-a hoje. Renova-me também. Amém.',
      practicalInvite: 'Lembre-se: você faz parte de uma história que começou há 2000 anos.'
    },
    {
      day: 2,
      title: 'Os primeiros cristãos',
      reading: {
        reference: 'Atos dos Apóstolos 2, 42-47',
        excerpt: '"Perseveravam na doutrina dos apóstolos, na comunhão, na fração do pão e nas orações..."',
      },
      understanding: 'Os primeiros cristãos viviam juntos, partilhavam tudo, rezavam e celebravam a Eucaristia. A Igreja de hoje é continuação direta disso.',
      prayer: 'Senhor, que eu viva como os primeiros cristãos: em comunhão, em oração, em partilha. Amém.',
      practicalInvite: 'Vá à Missa esta semana lembrando que é a mesma "fração do pão" dos apóstolos.'
    }
  ]
};

// Trilha 4 - Conhecendo Jesus pelos Evangelhos
const jesusGospels: Trail = {
  id: 'jesus-evangelhos',
  name: 'Conhecendo Jesus pelos Evangelhos',
  description: 'Encontre Jesus como pessoa através dos quatro Evangelhos.',
  duration: 'Variável por Evangelho',
  dailyTime: '10-15 minutos',
  whatItIs: 'Uma imersão nos Evangelhos para conhecer Jesus de perto: o que Ele disse, o que Ele fez, quem Ele revelou ser.',
  forWhom: 'Para quem quer um relacionamento mais profundo com Jesus, conhecendo-O pela Sua Palavra.',
  whatItIsNot: 'Não é estudo exegético. Não é competição. É encontro.',
  commitmentLevel: 'Flexível: escolha um Evangelho por vez.',
  days: [],
  subTrails: [
    {
      id: 'mateus',
      name: 'Evangelho segundo Mateus',
      description: 'Jesus, o Messias prometido a Israel',
      duration: '28 dias',
      days: [
        {
          day: 1,
          title: 'A genealogia de Jesus',
          reading: {
            reference: 'Mateus 1, 1-17',
            excerpt: '"Livro da genealogia de Jesus Cristo, filho de Davi, filho de Abraão..."',
          },
          understanding: 'Mateus começa com uma lista de nomes. Por quê? Para mostrar que Jesus não veio do nada — Ele é o cumprimento de uma promessa feita há séculos.',
          prayer: 'Jesus, Tu vieste de uma história. Entra também na minha história. Amém.',
          practicalInvite: 'Pense na sua própria história familiar. Deus também agiu ali.'
        },
        {
          day: 2,
          title: 'O nascimento de Jesus',
          reading: {
            reference: 'Mateus 1, 18-25',
            excerpt: '"Eis que a virgem conceberá e dará à luz um filho, e Ele será chamado Emanuel..."',
          },
          understanding: 'Emanuel significa "Deus conosco". Desde o nascimento, Jesus revela: Deus não está longe. Ele está aqui.',
          prayer: 'Emanuel, fica comigo hoje. Em tudo que eu fizer, que eu saiba que Tu estás presente. Amém.',
          practicalInvite: 'Repita durante o dia: "Deus está comigo."'
        }
      ]
    },
    {
      id: 'marcos',
      name: 'Evangelho segundo Marcos',
      description: 'Jesus, o Servo que age com poder',
      duration: '16 dias',
      days: [
        {
          day: 1,
          title: 'O início do Evangelho',
          reading: {
            reference: 'Marcos 1, 1-8',
            excerpt: '"Início do Evangelho de Jesus Cristo, Filho de Deus..."',
          },
          understanding: 'Marcos não perde tempo. Já na primeira linha, declara: Jesus é o Filho de Deus. O Evangelho de Marcos é urgente, direto, cheio de ação.',
          prayer: 'Jesus, Filho de Deus, que eu também vá direto ao que importa: Tu. Amém.',
          practicalInvite: 'Simplifique algo hoje. Vá ao essencial.'
        }
      ]
    },
    {
      id: 'lucas',
      name: 'Evangelho segundo Lucas',
      description: 'Jesus, o Salvador misericordioso',
      duration: '24 dias',
      days: [
        {
          day: 1,
          title: 'O anúncio a Maria',
          reading: {
            reference: 'Lucas 1, 26-38',
            excerpt: '"Ave, cheia de graça, o Senhor está contigo..."',
          },
          understanding: 'Lucas mostra Jesus através de Maria. Uma jovem simples recebe o anúncio mais importante da história. Deus escolhe os pequenos.',
          prayer: 'Maria, ensina-me a dizer "sim" a Deus, mesmo sem entender tudo. Amém.',
          practicalInvite: 'Reze uma Ave-Maria com calma, pensando no "sim" de Maria.'
        }
      ]
    },
    {
      id: 'joao',
      name: 'Evangelho segundo João',
      description: 'Jesus, o Verbo que revela o Pai',
      duration: '21 dias',
      days: [
        {
          day: 1,
          title: 'No princípio era o Verbo',
          reading: {
            reference: 'João 1, 1-5',
            excerpt: '"No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus..."',
          },
          understanding: 'João começa no início de tudo. Antes da criação, já existia Jesus — o Verbo, a Palavra de Deus. Tudo foi feito por Ele.',
          prayer: 'Verbo de Deus, fala ao meu coração. Que eu ouça Tua voz hoje. Amém.',
          practicalInvite: 'Leia em voz alta o versículo: "O Verbo era Deus."'
        }
      ]
    }
  ]
};

export const trails: Trail[] = [
  bible365Days,
  introFaith,
  churchHistory,
  jesusGospels
];

export function getTrailById(id: string): Trail | undefined {
  return trails.find(trail => trail.id === id);
}

export function getSubTrailById(trailId: string, subTrailId: string): SubTrail | undefined {
  const trail = getTrailById(trailId);
  return trail?.subTrails?.find(sub => sub.id === subTrailId);
}
