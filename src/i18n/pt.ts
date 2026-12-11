export const pt = {
  meta: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    homeTitle: 'Vinicius Santos · Desenvolvedor backend',
    homeDescription:
      'Desenvolvedor backend em São Paulo. APIs em Java/Spring Boot e C#/.NET, do código ao deploy em produção.',
    notFoundTitle: 'Página não encontrada · viniciusps.tech',
    jobTitle: 'Desenvolvedor backend',
  },
  a11y: {
    skip: 'Pular para o conteúdo',
    mainNav: 'Principal',
    langGroup: 'Idioma',
    langSwitch: 'Ver em português',
    newTab: '(abre em nova aba)',
    projectNav: 'Navegação entre projetos',
  },
  ids: {
    projects: 'projetos',
    experience: 'experiencia',
    stack: 'stack',
    contact: 'contato',
  },
  nav: {
    projects: 'projetos',
    experience: 'experiência',
    stack: 'stack',
    contact: 'contato',
    terminal: 'terminal',
    back: '← voltar',
    projectsPath: 'projetos',
  },
  hero: {
    tagline:
      'Desenvolvedor backend. Construo APIs em Java/Spring Boot e C#/.NET, do código ao deploy em produção.',
    facts: ['São Paulo, BR', 'Backend @ XP Inc.', 'ADS @ São Judas'],
    ctaProjects: 'Ver projetos',
    ctaCv: 'Baixar CV',
    ctaContact: 'Falar comigo →',
    window: 'zsh — viniciusps',
    lines: [
      { cmd: 'cat sobre.txt', out: ['backend developer · são paulo'] },
      { cmd: 'cat stack.txt', out: ['java · spring boot · c# · .net · python'] },
    ],
    photoAlt: 'Foto de Vinicius Santos',
  },
  projects: {
    prompt: 'ls projetos/ --destaque',
    title: 'Projetos em destaque',
    readCase: 'ler case study →',
    readCaseOf: 'Ler case study de',
    othersPrompt: 'ls -l projetos/outros/',
    othersLabel: 'Outros projetos',
    repoOf: 'Repositório de',
    status: {
      producao: 'em produção',
      pessoal: 'uso pessoal',
      academico: 'acadêmico',
    },
  },
  experience: {
    prompt: 'cat experiencia.log',
    title: 'Experiência',
    items: [
      {
        period: 'ago 2026 — atual',
        org: 'XP Inc.',
        role: 'Jovem Aprendiz de Engenharia de Software',
        teams: [
          {
            name: 'Time Growth PJ',
            period: 'nov 2026 — atual',
            bullets: [
              'Melhoro a responsividade das páginas entregues ao usuário final, garantindo layouts consistentes em diferentes dispositivos e tamanhos de tela.',
              'Valido fluxos de cadastro no front-end, identificando e corrigindo problemas que afetam a entrada de novos usuários.',
            ],
          },
          {
            name: 'Time de Renda Variável',
            period: 'ago 2026 — nov 2026',
            bullets: [
              'Desenvolvi e mantive APIs em C#/.NET da plataforma de renda variável, em um ambiente de serviços financeiros de alto tráfego.',
              'Atualizei 2 APIs em produção do .NET 8 para o .NET 10 e os drivers do MongoDB, validando as mudanças com testes automatizados antes do deploy.',
              'Migrei APIs em produção para um novo API gateway, validando roteamento e integrações para garantir a continuidade de serviços críticos de negociação.',
              'Monitorei releases e a saúde dos serviços com Dynatrace e Grafana, analisando dashboards de latência para reduzir o tempo de resposta (p95/p99).',
            ],
          },
        ],
      },
      {
        period: 'fev 2026 — jun 2028',
        org: 'Universidade São Judas Tadeu',
        role: 'Análise e Desenvolvimento de Sistemas',
        text: 'Com base anterior em Ciência da Computação.',
      },
    ],
  },
  stack: {
    prompt: 'stack --list',
    title: 'Stack',
    groups: [
      { label: 'backend', items: ['Java', 'Spring Boot', 'C# / .NET', 'Python'] },
      { label: 'dados', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
      { label: 'frontend', items: ['React', 'TypeScript'] },
      { label: 'infra & observabilidade', items: ['Docker · Coolify', 'nginx · Traefik', 'Dynatrace', 'Grafana'] },
    ],
  },
  github: {
    title: 'Atividade no GitHub',
    live: 'ao vivo',
    repos: 'repositórios públicos',
    contributions: 'contribuições no último ano',
    languages: 'linguagens mais usadas',
    commits: 'últimos commits públicos',
    loading: 'Carregando dados do GitHub…',
    fallback: 'Veja a atividade completa no perfil do GitHub',
    langSummary: 'Distribuição por linguagem:',
  },
  contact: {
    prompt: './contato.sh',
    title: 'Vamos conversar',
    text: 'Projetos, colaborações ou uma conversa sobre backend.',
    labels: { email: 'email', github: 'github', linkedin: 'linkedin', cv: 'cv' },
    cvLinks: 'baixar',
    cvPt: 'CV em português',
    cvEn: 'CV em inglês',
    form: {
      name: 'nome',
      namePh: 'Seu nome',
      email: 'email',
      emailPh: 'voce@empresa.com',
      message: 'mensagem',
      messagePh: 'Conte um pouco sobre o que você tem em mente',
      honeypot: 'Não preencha este campo',
      submit: 'Enviar mensagem',
      sending: 'Enviando…',
      success: 'Mensagem enviada. Obrigado! Respondo em breve.',
      errorInvalid: 'Confira os campos: nome (2+ caracteres), e-mail válido e mensagem (10+ caracteres).',
      errorRate: 'Muitas mensagens em pouco tempo. Tente de novo mais tarde.',
      errorGeneric: 'Não foi possível enviar agora. Tente de novo mais tarde ou fale comigo pelo LinkedIn.',
    },
    page: {
      title: 'Contato · viniciusps.tech',
      okTitle: 'Mensagem enviada',
      errTitle: 'Não foi possível enviar',
      back: '← voltar para o site',
    },
  },
  footer: {
    builtWith: 'feito com Astro · aperte',
    toOpen: 'para abrir o terminal',
  },
  caseStudy: {
    metaLabel: 'Resumo',
    role: 'papel',
    period: 'período',
    status: 'status',
    stack: 'stack',
    open: 'Abrir',
    repo: 'Ver repositório',
    allProjects: '← todos os projetos',
    next: 'próximo',
    credit: 'Design de interface',
  },
  notFound: {
    prompt: 'cd página-que-não-existe',
    error: 'cd: arquivo ou diretório não encontrado',
    title: '404',
    text: 'Essa página não existe ou mudou de lugar.',
    home: '← voltar para o início',
  },
  terminal: {
    title: 'viniciusps — terminal',
    close: 'fechar',
    user: 'visitante@viniciusps',
    inputLabel: 'Comando',
    placeholder: 'digite help',
    shortcuts: 'atalhos:',
    welcome: [
      'Bem-vindo ao terminal de viniciusps.tech.',
      'Digite help para ver os comandos ou use os atalhos abaixo.',
    ],
    help: [
      'comandos disponíveis:',
      '  whoami           quem sou eu',
      '  ls projetos      lista os projetos',
      '  open <projeto>   abre o case study',
      '  cat stack        tecnologias que uso',
      '  contato          como falar comigo',
      '  cv               baixar currículo (PDF)',
      '  lang pt|en       trocar idioma',
      '  clear            limpa a tela',
    ],
    whoami: [
      'Vinicius Santos — desenvolvedor backend em São Paulo.',
      'Java/Spring Boot e C#/.NET. Backend @ XP Inc., ADS @ São Judas.',
    ],
    stack: [
      'backend    java · spring boot · c# · .net · python',
      'dados      postgresql · mysql · mongodb',
      'frontend   react · typescript',
      'infra      docker · coolify · nginx · dynatrace · grafana',
    ],
    lsCommand: 'ls projetos',
    stackCommand: 'cat stack',
    contactCommand: 'contato',
    cvDownloading: 'baixando {file} ...',
    cvUnavailable: 'currículo em {lang} ainda não disponível. Disponível: {list}.',
    opening: 'abrindo {name} ...',
    noCase: '{name} ainda não tem case study. Abrindo o link do projeto ...',
    openUsage: 'uso: open <projeto>. Projetos: {list}',
    openUnknown: 'projeto não encontrado: {name}. Digite ls projetos.',
    langSwitching: 'trocando para {lang} ...',
    langUsage: 'uso: lang pt|en',
    sudo: 'visitante não está no arquivo sudoers. Este incidente será reportado.',
    notFound: 'comando não encontrado: {cmd}. Digite help.',
  },
} as const;

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Dict = Widen<typeof pt>;
