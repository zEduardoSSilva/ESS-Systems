// Lista de sistemas exibidos no portal.
// Edite à mão neste repositório. Ao salvar na main, o site é montado de novo.
window.SISTEMAS = [
  {
    "nome": "Cabinetry Management",
    "pagina": "marcenaria",
    "chamada": "Saiba em que etapa está cada móvel, do pedido ao despacho.",
    "desenho": "marcenaria",
    "depois": "Tudo num lugar só, do pedido ao despacho.",
    "diaADia": [
      { "titulo": "O pedido entra", "texto": "Cada peça ganha uma etiqueta com o seu código." },
      { "titulo": "A peça anda", "texto": "Quem está na produção lê a etiqueta no celular e marca a etapa." },
      { "titulo": "O material acompanha", "texto": "O almoxarifado fica no mesmo lugar que os pedidos." },
      { "titulo": "O móvel sai", "texto": "O despacho fica marcado, e o painel mostra o que está atrasado." }
    ],
    "recursos": [
      { "nome": "Pedidos e etiquetas", "texto": "Cada peça sai com uma etiqueta com o código dela." },
      { "nome": "Acompanhamento da produção", "texto": "Você vê em que etapa está cada peça." },
      { "nome": "Almoxarifado", "texto": "O material fica no mesmo lugar que os pedidos." },
      { "nome": "Despacho", "texto": "Fica marcado o que já saiu." },
      { "nome": "Painel de gestão", "texto": "Mostra os pedidos atrasados e o tempo de cada etapa." }
    ],
    "titulo": "Sistema para Marcenaria",
    "convite": "Quer um sistema assim na sua marcenaria?",
    "segmento": "Marcenaria",
    "problema": "Marcenaria controlando pedidos, produção e estoque em papel, sem saber em que etapa está cada móvel.",
    "solucao": "Sistema para marcenaria com pedidos e etiquetas, acompanhamento da produção, almoxarifado, despacho e painel de gestão.",
    "tecnologias": ["React", "FastAPI", "PostgreSQL", "Docker"],
    "link": "https://cabinetry-management.duckdns.org/",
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
    "nome": "Nexus Logistics Control",
    "pagina": "logistica",
    "chamada": "Pedidos, devoluções e despesas numa tela só, com relatórios que saem sozinhos.",
    "desenho": "logistica",
    "depois": "Sistema de gestão logística que gera os relatórios sozinho e avisa a equipe no horário certo.",
    "diaADia": [
      { "titulo": "O pedido aparece", "texto": "O painel mostra o status dos pedidos de cada filial." },
      { "titulo": "A devolução entra", "texto": "Devoluções e despesas ficam no mesmo lugar, fora da planilha." },
      { "titulo": "O relatório sai", "texto": "Em PDF e Excel, sem ninguém montar à mão." },
      { "titulo": "A equipe sabe", "texto": "O aviso chega pelo WhatsApp no horário certo." }
    ],
    "conversa": {
      "titulo": "Um aviso no WhatsApp",
      "mensagens": [
        { "de": "sistema", "texto": "Resumo das 7h, filial Centro" },
        { "de": "sistema", "texto": "Pedidos entregues ontem: 38 de 42\nDevoluções: 2\nDespesas para conferir: 1" },
        { "de": "sistema", "texto": "Relatório completo em PDF" }
      ]
    },
    "recursos": [
      { "nome": "Painel das filiais", "texto": "O andamento de cada filial numa tela." },
      { "nome": "Status de pedidos", "texto": "A situação de cada pedido, sem perguntar no grupo." },
      { "nome": "Devoluções", "texto": "Num lugar só, fora da planilha." },
      { "nome": "Conferência de despesas", "texto": "As despesas ficam junto da operação, prontas para conferir." },
      { "nome": "Relatórios em PDF e Excel", "texto": "Saem sozinhos, sem ninguém montar à mão." },
      { "nome": "Avisos pelo WhatsApp", "texto": "A equipe recebe o recado no horário certo." }
    ],
    "titulo": "Sistema de Logística",
    "convite": "Quer um sistema assim na sua operação?",
    "segmento": "Logística e distribuição",
    "situacao": "Em uso",
    "problema": "Rotina de centro de distribuição controlada em planilhas e mensagens soltas: status de pedidos, devoluções e despesas sem visão única, e relatórios montados à mão todo dia.",
    "solucao": "Sistema de gestão logística com painel das filiais, status de pedidos, devoluções e conferência de despesas. Gera relatórios em PDF e Excel sozinho e avisa a equipe pelo WhatsApp no horário certo.",
    "tecnologias": ["React", "TypeScript", "Node.js", "n8n", "WhatsApp"],
    "link": "https://logistics-control-ess.duckdns.org/",
    "imagem": ""
  },
  {
    "nome": "Nutrivida Health Hub",
    "pagina": "nutricionistas",
    "chamada": "Dieta, medidas e evolução de cada paciente no mesmo lugar.",
    "desenho": "nutricionistas",
    "depois": "Plataforma com área do nutricionista e área do paciente.",
    "diaADia": [
      { "titulo": "A consulta acontece", "texto": "As medidas e a composição corporal entram no histórico do paciente." },
      { "titulo": "O plano chega", "texto": "O paciente abre o plano alimentar e os materiais na área dele." },
      { "titulo": "O dia é anotado", "texto": "O que ele comeu fica no diário alimentar." },
      { "titulo": "Os dois conversam", "texto": "As dúvidas vão para o chat do sistema, em tempo real." }
    ],
    "recursos": [
      { "nome": "Plano alimentar", "texto": "O paciente abre o plano na área dele." },
      { "nome": "Diário alimentar", "texto": "O paciente anota o que comeu, e você acompanha." },
      { "nome": "Avaliação e composição corporal", "texto": "As medidas entram no histórico a cada consulta." },
      { "nome": "Prontuário", "texto": "O histórico do paciente fica num lugar só." },
      { "nome": "Materiais de orientação", "texto": "As orientações ficam sempre à mão do paciente." },
      { "nome": "Chat em tempo real", "texto": "As dúvidas ficam no sistema, fora do seu WhatsApp." }
    ],
    "titulo": "Sistema para Nutricionistas",
    "convite": "Quer um sistema assim no seu consultório?",
    "segmento": "Nutrição",
    "situacao": "Em uso",
    "problema": "Nutricionista acompanhando pacientes por WhatsApp, PDF e planilha, sem histórico organizado de dieta, medidas e evolução.",
    "solucao": "Plataforma com área do nutricionista e área do paciente: plano alimentar, diário alimentar, avaliação e composição corporal, prontuário, materiais de orientação e chat em tempo real.",
    "tecnologias": ["React", "TypeScript", "Firebase", "Tailwind CSS"],
    "link": "",
    "imagem": ""
  },
  {
    "nome": "Nexus",
    "pagina": "assistente-ia",
    "chamada": "As tarefas repetidas do dia resolvidas numa conversa no Telegram.",
    "desenho": "assistente",
    "depois": "Assistente com inteligência artificial que conversa pelo Telegram.",
    "diaADia": [
      { "titulo": "Você pede", "texto": "É só mandar uma mensagem no Telegram." },
      { "titulo": "Ele procura", "texto": "Consulta os outros sistemas da empresa e responde." },
      { "titulo": "Você aprova", "texto": "Nada vai para as redes sociais sem o seu ok." },
      { "titulo": "Ele faz", "texto": "Publica o que você aprovou e aciona as automações." }
    ],
    "conversa": {
      "titulo": "Uma conversa no Telegram",
      "mensagens": [
        { "de": "cliente", "texto": "Quantos pedidos estão atrasados hoje?" },
        { "de": "sistema", "texto": "Dois: o 1042 e o 1051. Os outros estão no prazo." },
        { "de": "cliente", "texto": "Prepara um post do armário que entregamos ontem" },
        { "de": "sistema", "texto": "O post está pronto. Posso publicar?" },
        { "de": "cliente", "texto": "Pode" },
        { "de": "sistema", "texto": "Publicado." }
      ]
    },
    "recursos": [
      { "nome": "Aciona automações", "texto": "Você pede na conversa, e a tarefa roda." },
      { "nome": "Publica nas redes sociais após aprovação", "texto": "Nada vai ao ar sem o seu ok." },
      { "nome": "Consulta os outros sistemas da empresa", "texto": "Responde com a informação que está neles." }
    ],
    "titulo": "Assistente Virtual com IA",
    "convite": "Quer um assistente assim na sua empresa?",
    "segmento": "Automação",
    "problema": "Tarefas repetitivas tomando o dia: responder mensagens, postar nas redes, buscar informação em vários sistemas.",
    "solucao": "Assistente com inteligência artificial que conversa pelo Telegram, aciona automações, publica nas redes sociais após aprovação e consulta os outros sistemas da empresa.",
    "tecnologias": ["Inteligência artificial", "n8n", "Telegram", "Node.js"],
    "link": "https://nexus-agents-ess.duckdns.org/",
    "imagem": ""
  }
];
