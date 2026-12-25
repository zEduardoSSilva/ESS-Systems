// Lista de sistemas exibidos no portal.
// Edite à mão neste repositório. Ao salvar na main, o site é montado de novo.
window.SISTEMAS = [
  {
    "nome": "Cabinetry Management",
    "pagina": "marcenaria",
    "chamada": "Saiba em que etapa está cada móvel, do pedido ao despacho.",
    "desenho": "marcenaria",
    "depois": "Tudo num lugar só, do pedido ao despacho.",
    "recursos": ["Pedidos e etiquetas", "Acompanhamento da produção", "Almoxarifado", "Despacho", "Painel de gestão"],
    "titulo": "Sistema para Marcenaria",
    "segmento": "Marcenaria",
    "problema": "Marcenaria controlando pedidos, produção e estoque em papel, sem saber em que etapa está cada móvel.",
    "solucao": "Sistema para marcenaria com pedidos e etiquetas, acompanhamento da produção, almoxarifado, despacho e painel de gestão.",
    "tecnologias": ["React", "FastAPI", "PostgreSQL", "Docker"],
    "link": "",
    "telas": [
      { "imagem": "assets/telas/marcenaria-painel.webp", "largura": 2160, "altura": 1350, "legenda": "Painel: pedidos atrasados, produção de cada dia e tempo de cada etapa." },
      { "imagem": "assets/telas/marcenaria-pedidos.webp", "largura": 2160, "altura": 1020, "legenda": "Pedidos: a situação, as peças prontas e o prazo de cada um." },
      { "imagem": "assets/telas/marcenaria-pedido.webp", "largura": 2160, "altura": 1350, "legenda": "Um pedido por dentro: em que etapa está cada peça." },
      { "imagem": "assets/telas/marcenaria-celular.webp", "largura": 975, "altura": 1850, "menor": true, "legenda": "No celular: quem está na produção lê a etiqueta e marca a etapa." },
      { "imagem": "assets/telas/marcenaria-etiqueta.webp", "largura": 1134, "altura": 567, "menor": true, "legenda": "A etiqueta colada em cada peça." }
    ],
    "telasNota": "Telas do sistema com dados inventados.",
    "imagem": "assets/telas/marcenaria-painel.webp"
  },
  {
    "nome": "ESS Logistics Control",
    "pagina": "logistica",
    "chamada": "Pedidos, devoluções e despesas numa tela só, com relatórios que saem sozinhos.",
    "desenho": "logistica",
    "depois": "Sistema de gestão logística que gera os relatórios sozinho e avisa a equipe no horário certo.",
    "recursos": ["Painel das filiais", "Status de pedidos", "Devoluções", "Conferência de despesas", "Relatórios em PDF e Excel", "Avisos pelo WhatsApp"],
    "titulo": "Sistema de Logística",
    "segmento": "Logística e distribuição",
    "problema": "Rotina de centro de distribuição controlada em planilhas e mensagens soltas: status de pedidos, devoluções e despesas sem visão única, e relatórios montados à mão todo dia.",
    "solucao": "Sistema de gestão logística com painel das filiais, status de pedidos, devoluções e conferência de despesas. Gera relatórios em PDF e Excel sozinho e avisa a equipe pelo WhatsApp no horário certo.",
    "tecnologias": ["React", "TypeScript", "Node.js", "n8n", "WhatsApp"],
    "link": "",
    "imagem": ""
  },
  {
    "nome": "Nutrivida Health Hub",
    "pagina": "nutricionistas",
    "chamada": "Dieta, medidas e evolução de cada paciente no mesmo lugar.",
    "desenho": "nutricionistas",
    "depois": "Plataforma com área do nutricionista e área do paciente.",
    "recursos": ["Plano alimentar", "Diário alimentar", "Avaliação e composição corporal", "Prontuário", "Materiais de orientação", "Chat em tempo real"],
    "titulo": "Sistema para Nutricionistas",
    "segmento": "Nutrição",
    "problema": "Nutricionista acompanhando pacientes por WhatsApp, PDF e planilha, sem histórico organizado de dieta, medidas e evolução.",
    "solucao": "Plataforma com área do nutricionista e área do paciente: plano alimentar, diário alimentar, avaliação e composição corporal, prontuário, materiais de orientação e chat em tempo real.",
    "tecnologias": ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    "link": "https://nutrivida-health-hub-02073918.web.app/",
    "imagem": ""
  },
  {
    "nome": "Nexus",
    "pagina": "assistente-ia",
    "chamada": "As tarefas repetidas do dia resolvidas numa conversa no Telegram.",
    "desenho": "assistente",
    "depois": "Assistente com inteligência artificial que conversa pelo Telegram.",
    "recursos": ["Aciona automações", "Publica nas redes sociais após aprovação", "Consulta os outros sistemas da empresa"],
    "titulo": "Assistente Virtual com IA",
    "segmento": "Automação",
    "problema": "Tarefas repetitivas tomando o dia: responder mensagens, postar nas redes, buscar informação em vários sistemas.",
    "solucao": "Assistente com inteligência artificial que conversa pelo Telegram, aciona automações, publica nas redes sociais após aprovação e consulta os outros sistemas da empresa.",
    "tecnologias": ["Inteligência artificial", "n8n", "Telegram", "Node.js"],
    "link": "",
    "imagem": ""
  }
];
