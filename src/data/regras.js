/* =====================================================================================
   ⬇️ ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR ⬇️

   Nome da cidade, links e TODAS as regras ficam aqui.
   Não precisa saber programar: troque os textos entre aspas.

   Regras de ouro para não quebrar nada:
   - Todo texto fica entre aspas: "assim"
   - Cada item termina com vírgula
   - Aspas dentro do texto? Use aspas simples: "o jogador disse 'oi'"

   Depois de editar, rode "npm run build" e suba a pasta dist/ de novo.
   ===================================================================================== */

export const CONFIG = {
  cidade: 'Star City RP',
  subtitulo: 'Regras do servidor',
  atualizado: '23/07/2026', // data da última alteração

  discord: 'https://discord.gg/starcity',
  loja: '', // link do site da loja, se tiver
  conectar: '', // ex: "fivem://connect/seuip:30120"

  aviso:
    'Ao entrar na cidade você concorda com todas as regras abaixo. Desconhecimento de regra não é desculpa.',
}

/* Punições: "id": o que você usa na regra. "label"/"cor": o que aparece na tela.
   Cores possíveis: "amarelo", "laranja", "vermelho". */
export const PUNICOES = {
  advertencia: { label: 'Advertência', cor: 'amarelo', peso: 1 },
  kick: { label: 'Kick', cor: 'amarelo', peso: 2 },
  ban1: { label: 'Ban 1 dia', cor: 'laranja', peso: 3 },
  ban3: { label: 'Ban 3 dias', cor: 'laranja', peso: 4 },
  ban7: { label: 'Ban 7 dias', cor: 'vermelho', peso: 5 },
  banperm: { label: 'Ban permanente', cor: 'vermelho', peso: 6 },
}

/* Campos de uma regra:
     titulo   -> obrigatório
     detalhe  -> opcional (explicação/exemplo)
     punicao  -> opcional (um id de PUNICOES)
     novo     -> opcional; coloque  novo: true  para aparecer a etiqueta "novo" */
export const CATEGORIAS = [
  {
    icone: '📜',
    nome: 'Regras gerais',
    descricao: 'Valem em qualquer situação dentro da cidade.',
    regras: [
      {
        titulo: 'Respeite todos os jogadores fora do personagem',
        detalhe:
          'Ofensa pessoal, racismo, homofobia, xenofobia ou qualquer preconceito no OOC (fora do RP) não é tolerado em hipótese alguma.',
        punicao: 'banperm',
      },
      {
        titulo: 'É proibido qualquer conteúdo sexual envolvendo menores',
        detalhe: 'Banimento imediato e permanente, sem direito a recurso.',
        punicao: 'banperm',
      },
      {
        titulo: 'Não divulgue outros servidores',
        detalhe: 'Vale para chat, voz, Discord e qualquer canal da cidade.',
        punicao: 'banperm',
      },
      {
        titulo: 'Uso de cheat, mod menu ou qualquer software de trapaça é proibido',
        detalhe: 'Inclui injetores, aimbot, ESP, speedhack e mods que dão vantagem.',
        punicao: 'banperm',
      },
      {
        titulo: 'Uma conta por pessoa',
        detalhe: 'Conta secundária para fugir de punição é considerada evasão de ban.',
        punicao: 'banperm',
      },
      {
        titulo: 'Não é permitido vender ou trocar itens da cidade por dinheiro real',
        detalhe: 'A única forma de comprar algo com dinheiro real é a loja oficial.',
        punicao: 'banperm',
      },
      {
        titulo: 'Você é responsável pela sua conta',
        detalhe: 'Emprestou e a pessoa quebrou regra? A punição vai para a sua conta.',
        punicao: 'ban3',
      },
    ],
  },

  {
    icone: '🎭',
    nome: 'Roleplay',
    descricao: 'O que faz a cidade ser uma cidade, e não um deathmatch.',
    regras: [
      {
        titulo: 'Mantenha o personagem o tempo todo (Fear RP)',
        detalhe:
          'Seu personagem tem medo de morrer. Com uma arma apontada para a sua cabeça, você obedece — não saca arma, não sai correndo, não ignora.',
        punicao: 'ban1',
      },
      {
        titulo: 'Metagaming é proibido',
        detalhe:
          'Usar no personagem informação que você só sabe fora dele: Discord, stream, print, conversa por fora. Se o personagem não viu, ele não sabe.',
        punicao: 'ban3',
      },
      {
        titulo: 'Powergaming é proibido',
        detalhe:
          'Forçar situações irreais ou não dar chance de resposta ao outro jogador. Ex.: carregar 5 pessoas sozinho, sobreviver a coisas impossíveis, ações em /me que o outro não pode contestar.',
        punicao: 'ban3',
      },
      {
        titulo: 'Não faça Combat Logging',
        detalhe:
          'Sair da cidade durante RP, perseguição, assalto ou enquanto está ferido para escapar da situação.',
        punicao: 'ban7',
      },
      {
        titulo: 'Respeite o New Life Rule',
        detalhe:
          'Morreu e reviveu no hospital? Seu personagem esquece o que causou a morte, não volta ao local e não busca vingança daquele acontecimento.',
        punicao: 'ban1',
      },
      {
        titulo: 'Não use RP como desculpa para atrapalhar',
        detalhe:
          '"Meu personagem é assim" não justifica quebrar regra, incomodar todo mundo ou inviabilizar o RP dos outros.',
        punicao: 'ban1',
      },
      {
        titulo: 'Nomes precisam ser realistas',
        detalhe:
          'Nada de nomes de personalidades, memes ou nomes ofensivos. Seu personagem é uma pessoa comum.',
        punicao: 'advertencia',
      },
    ],
  },

  {
    icone: '🔫',
    nome: 'Combate e PVP',
    descricao: 'Quando pode atirar, e quando definitivamente não pode.',
    regras: [
      {
        titulo: 'RDM é proibido',
        detalhe: 'Random Deathmatch: matar alguém sem nenhum motivo de RP e sem interação prévia.',
        punicao: 'ban3',
      },
      {
        titulo: 'VDM é proibido',
        detalhe: 'Vehicle Deathmatch: usar o veículo como arma para atropelar sem contexto de RP.',
        punicao: 'ban3',
      },
      {
        titulo: 'Todo confronto precisa de motivo e interação antes',
        detalhe:
          'Antes de partir para a violência, tem que existir uma construção: ameaça, conflito, dívida, rivalidade. Bala sem história é RDM.',
        punicao: 'ban3',
      },
      {
        titulo: 'Não faça Spawn Kill',
        detalhe: 'Matar jogadores em áreas de spawn, hospital ou pontos seguros da cidade.',
        punicao: 'ban3',
      },
      {
        titulo: 'Zonas seguras não têm confronto',
        detalhe:
          'Hospital, delegacia, prefeitura, oficina e outras áreas marcadas como seguras. Puxar RP de crime nesses locais é proibido.',
        punicao: 'ban1',
      },
      {
        titulo: 'Não atire de dentro do carro em movimento sem sentido',
        detalhe: 'Drive-by só com contexto claro de RP e com o confronto já estabelecido.',
        punicao: 'ban1',
      },
    ],
  },

  {
    icone: '💰',
    nome: 'Crimes e assaltos',
    descricao: 'Roubar faz parte. Roubar sem RP não.',
    regras: [
      {
        titulo: 'Assalto precisa de RP, não só de arma na cara',
        detalhe:
          'Aborde, converse, dê contexto. Chegar atirando e revistando não é assalto, é RDM.',
        punicao: 'ban1',
      },
      {
        titulo: 'Não assalte jogadores recém-chegados',
        detalhe: 'Quem tem menos de 3 horas na cidade está aprendendo. Deixe a pessoa se ambientar.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Respeite o limite de participantes por assalto',
        detalhe:
          'Consulte o limite de cada roubo no Discord. Assalto com gente demais quebra o equilíbrio da cidade.',
        punicao: 'ban1',
      },
      {
        titulo: 'Refém é pessoa, não escudo',
        detalhe:
          'O refém precisa ser tratado como refém no RP. Usar alguém só como escudo humano é powergaming.',
        punicao: 'ban1',
      },
      {
        titulo: 'Não roube veículo de emergência',
        detalhe:
          'Viaturas, ambulâncias e veículos de serviço estão fora do jogo, salvo em RP autorizado pela staff.',
        punicao: 'ban1',
      },
      {
        titulo: 'Perdeu o assalto, perdeu',
        detalhe:
          'Foi preso ou morreu? Aceite o desfecho. Voltar para retomar o item é New Life Rule quebrado.',
        punicao: 'ban1',
      },
    ],
  },

  {
    icone: '👥',
    nome: 'Facções e organizações',
    descricao: 'Para quem joga em grupo.',
    regras: [
      {
        titulo: 'Guerra de facção precisa de motivo de RP',
        detalhe: 'Território, dívida, traição, rivalidade construída. Guerra do nada não é aceita.',
        punicao: 'ban3',
      },
      {
        titulo: 'Não faça Zerg',
        detalhe:
          'Juntar várias facções aliadas para atacar em número absurdamente maior. Respeite o limite combinado por conflito.',
        punicao: 'ban3',
      },
      {
        titulo: 'Membro de facção representa a facção',
        detalhe:
          'Quebra de regra em grupo pode gerar punição para a organização inteira, incluindo perda de território.',
        punicao: 'ban3',
      },
      {
        titulo: 'Não use canal externo para coordenar em tempo real',
        detalhe:
          'Comunicação durante ação é pelo rádio do jogo. Discord por fora durante o RP é metagaming.',
        punicao: 'ban3',
      },
    ],
  },

  {
    icone: '🚗',
    nome: 'Veículos',
    descricao: 'Dirigir como se estivesse dirigindo de verdade.',
    regras: [
      {
        titulo: 'Dirija de forma realista',
        detalhe:
          'Nada de capotar de propósito, andar na contramão sem motivo ou tratar o carro como se você tivesse dez vidas.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Carro capotado ou destruído fica no local',
        detalhe:
          'Chame o mecânico ou o guincho. Não saia dirigindo um carro que deveria estar inutilizado.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Não use veículo para fugir de RP',
        detalhe: 'Entrar no carro e sumir no meio de uma abordagem é fuga de RP.',
        punicao: 'ban1',
      },
      {
        titulo: 'Respeite o tipo de veículo de cada função',
        detalhe: 'Veículo de facção, de emprego ou de emergência só é usado por quem tem direito.',
        punicao: 'ban1',
      },
    ],
  },

  {
    icone: '🚑',
    nome: 'Polícia e emergência',
    descricao: 'Vale para quem é do serviço e para quem lida com ele.',
    regras: [
      {
        titulo: 'Nunca ataque médico em serviço',
        detalhe: 'Paramédico é neutro. Matar, sequestrar ou impedir atendimento é falta grave.',
        punicao: 'ban3',
      },
      {
        titulo: 'Policial não usa o cargo para vantagem própria',
        detalhe:
          'Abuso de autoridade, prisão sem motivo, uso de recurso do estado para benefício pessoal — tudo isso é punido e pode gerar perda do cargo.',
        punicao: 'ban3',
      },
      {
        titulo: 'Abordagem policial precisa de RP dos dois lados',
        detalhe: 'O policial constrói a abordagem; o civil não ignora nem sai correndo sem contexto.',
        punicao: 'ban1',
      },
      {
        titulo: 'Corrupção só com RP construído e autorização',
        detalhe:
          'Policial corrupto existe, mas precisa de história por trás e aval da staff, não é livre para todos.',
        punicao: 'ban3',
      },
    ],
  },

  {
    icone: '💬',
    nome: 'Chat e comunicação',
    descricao: 'Como falar dentro e fora do personagem.',
    regras: [
      {
        titulo: 'Use o microfone para falar como personagem',
        detalhe: 'A voz é sempre IC (in character). Assunto fora do personagem vai no canal certo.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Não fale OOC no meio do RP',
        detalhe: 'Reclamação, dúvida ou discussão de regra: use o suporte do Discord, não a cena.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Nada de música alta, som estourado ou gritaria no microfone',
        detalhe: 'Soundboard e áudio distorcido atrapalham todo mundo por perto.',
        punicao: 'kick',
      },
      {
        titulo: 'Rádio e celular são itens do RP',
        detalhe: 'Só use se o personagem tiver o item e fizer sentido usar naquele momento.',
        punicao: 'advertencia',
      },
    ],
  },

  {
    icone: '🐞',
    nome: 'Bugs e exploits',
    descricao: 'Achou algo quebrado? Reporte, não use.',
    regras: [
      {
        titulo: 'Abusar de bug é proibido',
        detalhe:
          'Duplicação de item ou dinheiro, atravessar parede, bug de loja ou de veículo. Usar em benefício próprio é banimento.',
        punicao: 'banperm',
      },
      {
        titulo: 'Encontrou um bug? Reporte no Discord',
        detalhe: 'Quem reporta ajuda a cidade e pode ser recompensado. Quem esconde e usa, é banido.',
      },
      {
        titulo: 'Não ensine bug para outros jogadores',
        detalhe: 'Divulgar exploit tem a mesma punição de usar.',
        punicao: 'banperm',
      },
    ],
  },

  {
    icone: '🛟',
    nome: 'Staff e suporte',
    descricao: 'Como pedir ajuda e o que esperar.',
    regras: [
      {
        titulo: 'Abra ticket no Discord para qualquer denúncia',
        detalhe: 'Traga provas: vídeo é o ideal, print ajuda. Sem prova fica difícil agir.',
      },
      {
        titulo: 'Denúncia falsa é punida',
        detalhe: 'Usar o suporte para perseguir alguém gera punição para quem denunciou.',
        punicao: 'ban3',
      },
      {
        titulo: 'Decisão da staff é final',
        detalhe:
          'Discordou? Argumente no ticket, com respeito. Discutir no meio do RP ou no chat geral não resolve.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Não peça item, dinheiro ou cargo para a staff',
        detalhe: 'A staff não interfere na economia nem entrega vantagem para ninguém.',
        punicao: 'advertencia',
      },
      {
        titulo: 'Não se passe por membro da equipe',
        detalhe: 'Fingir ser staff para intimidar ou enganar jogadores é falta grave.',
        punicao: 'banperm',
      },
    ],
  },
]

export const GLOSSARIO = [
  { termo: 'RP', significado: 'Roleplay. Interpretar um personagem como se fosse uma pessoa real na cidade.' },
  { termo: 'IC', significado: 'In Character. Tudo que acontece dentro do personagem.' },
  { termo: 'OOC', significado: 'Out of Character. Você, jogador, fora do personagem.' },
  { termo: 'RDM', significado: 'Random Deathmatch. Matar alguém sem motivo nem interação de RP.' },
  { termo: 'VDM', significado: 'Vehicle Deathmatch. Usar o carro como arma, atropelando sem contexto.' },
  { termo: 'Metagaming', significado: 'Usar no personagem uma informação que só você, jogador, sabe.' },
  { termo: 'Powergaming', significado: 'Forçar situação irreal ou não dar chance de resposta ao outro jogador.' },
  { termo: 'Fear RP', significado: 'Seu personagem tem medo de morrer e age de acordo com esse medo.' },
  { termo: 'New Life Rule', significado: 'Ao morrer e reviver, o personagem esquece o que causou a morte.' },
  { termo: 'Combat Log', significado: 'Sair do jogo para escapar de uma situação de RP.' },
  { termo: 'Zerg', significado: 'Juntar gente demais de vários grupos para atacar em vantagem absurda.' },
  { termo: 'Ticket', significado: 'Chamado aberto no Discord para falar com a equipe.' },
]
