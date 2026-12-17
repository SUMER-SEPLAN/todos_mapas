/**
 * ============================================================================
 * PORTAL PROJETOS DIGITAIS SUMER — BASE DE DADOS CENTRALIZADA
 * ============================================================================
 * Edite facilmente o status, progresso, descrição ou links de cada projeto!
 *
 * Valores aceitos para `status`:
 *  - 'concluido'            → Concluído
 *  - 'atualizacao_continua' → Atualização Contínua
 *  - 'em_andamento'         → Em Andamento
 *  - 'em_construcao'        → Em Construção
 *  - 'pausado'              → Pausado
 *  - 'referencia'           → Referência Nacional
 * ============================================================================
 */

window.SUMER_DATA = {
  statusMeta: {
    concluido: {
      label: 'Concluído',
      shortLabel: 'Concluído',
      color: '#10b981',
      bgDark: 'rgba(16, 185, 129, 0.14)',
      borderDark: 'rgba(16, 185, 129, 0.38)',
      bgLight: '#ecfdf5',
      textLight: '#047857'
    },
    atualizacao_continua: {
      label: 'Atualização Contínua',
      shortLabel: 'Contínuo',
      color: '#38bdf8',
      bgDark: 'rgba(56, 189, 248, 0.14)',
      borderDark: 'rgba(56, 189, 248, 0.38)',
      bgLight: '#eff6ff',
      textLight: '#0369a1'
    },
    em_andamento: {
      label: 'Em Andamento',
      shortLabel: 'Andamento',
      color: '#e59a24',
      bgDark: 'rgba(229, 154, 36, 0.16)',
      borderDark: 'rgba(229, 154, 36, 0.42)',
      bgLight: '#fffbeb',
      textLight: '#b45309'
    },
    em_construcao: {
      label: 'Em Construção',
      shortLabel: 'Construção',
      color: '#f97316',
      bgDark: 'rgba(249, 115, 22, 0.16)',
      borderDark: 'rgba(249, 115, 22, 0.42)',
      bgLight: '#fff7ed',
      textLight: '#c2410c'
    },
    pausado: {
      label: 'Pausado',
      shortLabel: 'Pausado',
      color: '#94a3b8',
      bgDark: 'rgba(148, 163, 184, 0.16)',
      borderDark: 'rgba(148, 163, 184, 0.38)',
      bgLight: '#f1f5f9',
      textLight: '#475569'
    },
    referencia: {
      label: 'Referência Nacional',
      shortLabel: 'Referência',
      color: '#a78bfa',
      bgDark: 'rgba(167, 139, 250, 0.15)',
      borderDark: 'rgba(167, 139, 250, 0.38)',
      bgLight: '#f5f3ff',
      textLight: '#6d28d9'
    }
  },

  projects: [
    // =========================================================================
    // GRUPO 1: MAPAS INTERATIVOS (12 — VISIBILIDADE MÁXIMA · 12 IMAGENS ÚNICAS)
    // =========================================================================
    {
      id: 'mapa-geoeletrico-pi',
      code: 'MAP-01',
      title: 'Mapa Geoelétrico do Piauí',
      shortTitle: 'Geoelétrico Piauí',
      type: 'mapa',
      category: 'Energia',
      status: 'atualizacao_continua',
      progress: 95,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_ENERGIA/',
      thumb: 'assets/mapas/energia_pi.png',
      scope: 'Estado do Piauí · 224 municípios',
      tech: 'QGIS · WebGIS Interativo',
      responsible: 'SUMER / COED · SEPLAN-PI',
      updatedAt: 'Atualização contínua',
      description:
        'Cartografia georreferenciada da infraestrutura elétrica e do potencial renovável do Piauí: subestações, linhas de transmissão, usinas eólicas e solares, áreas prioritárias para expansão e integração com a rede do SIN.'
    },
    {
      id: 'mapa-peepi-pi',
      code: 'MAP-02',
      title: 'Mapa Eletroenergético — PEEPI Piauí',
      shortTitle: 'PEEPI Piauí',
      type: 'mapa',
      category: 'Energia',
      status: 'em_construcao',
      progress: 72,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/PEEPI_mapa/',
      thumb: 'assets/mapas/peepi_pi.jpg',
      scope: 'Planejamento Eletroenergético 2026–2035',
      tech: 'WebGIS · Cadernos PEEPI',
      responsible: 'SUMER / GEER · SEPLAN-PI',
      updatedAt: 'Em construção ativa',
      description:
        'Camada cartográfica interativa do Planejamento Eletroenergético do Estado do Piauí (PEEPI), reunindo diagnóstico de rede AT/MT/BT, 101 subestações, qualidade do fornecimento (DEC/FEC), vulnerabilidade elétrica (IVEL) e zoneamento de aptidão.'
    },
    {
      id: 'mapa-mineracao-pi',
      code: 'MAP-03',
      title: 'Mapa de Mineração do Piauí',
      shortTitle: 'Mineração Piauí',
      type: 'mapa',
      category: 'Mineração',
      status: 'atualizacao_continua',
      progress: 95,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_MINERACAO/',
      thumb: 'assets/mapas/mineracao_pi.png',
      scope: 'Estado do Piauí · Processos ANM',
      tech: 'QGIS · WebGIS · SIGMINE',
      responsible: 'SUMER / GEMR · SEPLAN-PI',
      updatedAt: 'Atualização contínua',
      description:
        'Visualização espacial dos processos minerários ativos, substâncias estratégicas (ferro, níquel, fosfato, calcário, opala de Pedro II e terras raras), arrecadação de CFEM e corredores logísticos minerais no território piauiense.'
    },
    {
      id: 'mapa-levantamento-sgb',
      code: 'MAP-04',
      title: 'Levantamento Aerogeofísico SGB',
      shortTitle: 'Levantamento SGB',
      type: 'mapa',
      category: 'Mineração',
      status: 'em_construcao',
      progress: 65,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/levantamento_sgb/',
      thumb: 'assets/mapas/levantamento_sgb.jpg',
      scope: 'Bacia do Parnaíba · Acordo SGB / MME',
      tech: 'WebGIS · Aerogeofísica Aérea (SGB)',
      responsible: 'SUMER / GEMR · SGB',
      updatedAt: 'Em construção ativa',
      description:
        'Acompanhamento espacial do levantamento aerogeofísico de alta resolução realizado por aeronave com sensores magnetométricos e gamaespectrométricos em parceria com o Serviço Geológico do Brasil (SGB), visando mapear minerais críticos e estratégicos.'
    },
    {
      id: 'mapa-hidrico-pi',
      code: 'MAP-05',
      title: 'Atlas de Recursos Hídricos (WebGIS)',
      shortTitle: 'Recursos Hídricos',
      type: 'mapa',
      category: 'Hídrico & Ambiental',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_HIDRICO/',
      thumb: 'assets/mapas/hidrico_pi.png',
      scope: 'Bacias Hidrográficas do Piauí',
      tech: 'QGIS · WebGIS · Outorgas',
      responsible: 'SUMER / COED · SEPLAN-PI',
      updatedAt: 'Entregue · Out/2025',
      description:
        'Mapa interativo integrando bacias hidrográficas, outorgas estaduais e federais, disponibilidade hídrica superficial e subterrânea, reservatórios e áreas prioritárias para segurança hídrica e irrigação sustentável.'
    },
    {
      id: 'mapa-residuos-pi',
      code: 'MAP-06',
      title: 'Mapa de Resíduos Sólidos do Piauí',
      shortTitle: 'Resíduos Sólidos',
      type: 'mapa',
      category: 'Hídrico & Ambiental',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_RESIDUOS/',
      thumb: 'assets/mapas/residuos_pi.png',
      scope: 'PGRS Piauí · Consórcios & Municípios',
      tech: 'QGIS · WebGIS Ambiental',
      responsible: 'SUMER / SEPLAN · MPPI · TCE',
      updatedAt: 'Entregue · Dez/2025',
      description:
        'Base cartográfica de apoio ao Plano Estadual de Gestão de Resíduos Sólidos, mapeando aterros em operação, áreas de transbordo, adesão municipal, consórcios intermunicipais e diagnóstico ambiental.'
    },
    {
      id: 'mapa-agricola-pi',
      code: 'MAP-07',
      title: 'Mapa Agrícola do Piauí',
      shortTitle: 'Agrícola Piauí',
      type: 'mapa',
      category: 'Território & Obras',
      status: 'em_andamento',
      progress: 85,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_AGRO/',
      thumb: 'assets/mapas/agricola_pi.png',
      scope: 'Territórios Produtivos · Agricultura Irrigada',
      tech: 'QGIS · WebGIS Territorial',
      responsible: 'SUMER / COED · UFV · SEPLAN-PI',
      updatedAt: 'Em atualização',
      description:
        'Mapeamento temático da produção agrícola estadual, polos de irrigação, uso e cobertura do solo e sinergias entre disponibilidade hídrica, infraestrutura energética rural e cadeias produtivas.'
    },
    {
      id: 'mapa-obras-pi',
      code: 'MAP-08',
      title: 'Mapa de Obras do Estado do Piauí',
      shortTitle: 'Mapa de Obras',
      type: 'mapa',
      category: 'Território & Obras',
      status: 'atualizacao_continua',
      progress: 90,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_OBRAS/',
      thumb: 'assets/mapas/obras_pi.png',
      scope: 'Monitoramento Territorial · SIMO',
      tech: 'QGIS · WebGIS · Banco SIMO',
      responsible: 'SEPLAN-PI / SUMER',
      updatedAt: 'Atualização contínua',
      description:
        'Localização georreferenciada de obras estruturantes e investimentos públicos estaduais integrada às camadas do SIMO (órgãos, tipologia, cronograma, valores e registros fotográficos por município).'
    },
    {
      id: 'mapa-desv-rural-pi',
      code: 'MAP-09',
      title: 'Política de Desenvolvimento Rural',
      shortTitle: 'Desenv. Rural',
      type: 'mapa',
      category: 'Território & Obras',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_POLI_DES_RURAL/',
      thumb: 'assets/mapas/politica_desv_rural.png',
      scope: 'Territórios Rurais · PSI / SEPLAN',
      tech: 'QGIS · WebGIS Territorial',
      responsible: 'SEPLAN (SUTEF/SUMER) · INTERPI · SAF',
      updatedAt: 'Entregue · Fev/2026',
      description:
        'Atlas territorial de suporte técnico ao projeto PSI / SEPLAN, articulado com INTERPI, SAF e SEMARH para monitorar políticas públicas rurais, inclusão produtiva e energia no campo.'
    },
    {
      id: 'mapa-turismo-pi',
      code: 'MAP-10',
      title: 'Mapa de Turismo do Piauí',
      shortTitle: 'Turismo Piauí',
      type: 'mapa',
      category: 'Território & Obras',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_TURISMO/',
      thumb: 'assets/mapas/turismo_pi.png',
      scope: 'Polos e Rotas Turísticas do Piauí',
      tech: 'QGIS · WebGIS Temático',
      responsible: 'SEPLAN-PI / SUMER',
      updatedAt: 'Entregue · Set/2025',
      description:
        'Cartografia interativa dos polos turísticos, praias, cachoeiras, cavernas, parques (Delta do Parnaíba, Serra da Capivara, Sete Cidades e Rota da Opala em Pedro II) e infraestrutura de acesso.'
    },
    {
      id: 'mapa-geoeletrico-se',
      code: 'MAP-11',
      title: 'Mapa Geoelétrico de Sergipe',
      shortTitle: 'Geoelétrico Sergipe',
      type: 'mapa',
      category: 'Energia',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_ENERGIA_SE',
      thumb: 'assets/mapas/energia_se.png',
      scope: 'Cooperação Técnica · Piauí & Sergipe',
      tech: 'QGIS · WebGIS · ACT Desenvolve-SE',
      responsible: 'SUMER-PI · Desenvolve-SE',
      updatedAt: 'Lançado · Fev/2026',
      description:
        'Primeiro fruto interestadual da tecnologia cartográfica da SUMER, desenvolvido via Acordo de Cooperação Técnica com a Desenvolve-SE para mapear subestações, centrais geradoras, qualidade elétrica e potenciais energéticos de Sergipe.'
    },
    {
      id: 'mapa-mineracao-se',
      code: 'MAP-12',
      title: 'Mapa de Mineração de Sergipe',
      shortTitle: 'Mineração Sergipe',
      type: 'mapa',
      category: 'Mineração',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/QGIS_MINERACAO_SE/',
      thumb: 'assets/mapas/mineracao_se.png',
      scope: 'Cooperação Técnica · Piauí & Sergipe',
      tech: 'QGIS · WebGIS · ACT Desenvolve-SE',
      responsible: 'SUMER-PI · Desenvolve-SE',
      updatedAt: 'Lançado · Fev/2026',
      description:
        'Replicação do observatório mineral piauiense para o Estado de Sergipe no âmbito do acordo técnico entre SEPLAN-PI e Desenvolve-SE, integrando processos minerários, litologias, dados do SGB e atração de investimentos.'
    },

    // =========================================================================
    // GRUPO 2: PAINÉIS POWER BI (5 — 5 IMAGENS ÚNICAS)
    // =========================================================================
    {
      id: 'bi-energia',
      code: 'BI-01',
      title: 'Painel de Energia do Piauí',
      shortTitle: 'BI Energia',
      type: 'powerbi',
      category: 'Energia',
      status: 'atualizacao_continua',
      progress: 95,
      featured: true,
      embeddable: true,
      url: 'https://app.powerbi.com/view?r=eyJrIjoiMjQ4YjJhYmUtZjdhOS00YjMwLWFlZDYtZjZlYjllYWFkNWY2IiwidCI6IjI0ZGIwOWQ3LTI5MTctNGYzZC04YTUyLTM0YjFiMWIyYTM1OSJ9',
      thumb: 'assets/mapas/bi_energia.jpg',
      scope: 'Geração, Consumo, GD e Matriz Elétrica',
      tech: 'Microsoft Power BI · Dados Abertos',
      responsible: 'SUMER / COED · SEPLAN-PI',
      updatedAt: 'Atualização contínua',
      description:
        'Painel analítico do Observatório de Energia da SUMER com indicadores dinâmicos de capacidade instalada (eólica, solar centralizada e geração distribuída), consumo setorial, histórico de expansão e participação renovável do Piauí.'
    },
    {
      id: 'bi-mineracao',
      code: 'BI-02',
      title: 'Painel de Mineração do Piauí',
      shortTitle: 'BI Mineração',
      type: 'powerbi',
      category: 'Mineração',
      status: 'atualizacao_continua',
      progress: 95,
      featured: true,
      embeddable: true,
      url: 'https://app.powerbi.com/view?r=eyJrIjoiZWM4MzIwMjItMzBhMC00ZTY0LWJmNjUtNzg1NjZlNzdhNzI0IiwidCI6IjI0ZGIwOWQ3LTI5MTctNGYzZC04YTUyLTM0YjFiMWIyYTM1OSJ9',
      thumb: 'assets/mapas/bi_mineracao.jpg',
      scope: 'CFEM, Exportações e Processos ANM',
      tech: 'Microsoft Power BI · ANM / COMEXSTAT',
      responsible: 'SUMER / GEMR · SEPLAN-PI',
      updatedAt: 'Atualização contínua',
      description:
        'Inteligência de dados do setor mineral piauiense reunindo evolução de exportações minerais (COMEXSTAT), arrecadação e distribuição da CFEM por município, substâncias exploradas e fases dos processos minerários junto à ANM.'
    },
    {
      id: 'bi-recursos-hidricos',
      code: 'BI-03',
      title: 'Atlas Recursos Hídricos (Power BI)',
      shortTitle: 'BI Recursos Hídricos',
      type: 'powerbi',
      category: 'Hídrico & Ambiental',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://app.powerbi.com/view?r=eyJrIjoiMWY5OWI4NmYtMjA5Ny00OWQ1LTkzNGEtYjAxNDE3M2NlMTZhIiwidCI6IjI0ZGIwOWQ3LTI5MTctNGYzZC04YTUyLTM0YjFiMWIyYTM1OSJ9',
      thumb: 'assets/mapas/bi_hidrico.jpg',
      scope: 'Outorgas, Demanda e Governança Hídrica',
      tech: 'Microsoft Power BI · ANA / SEMARH',
      responsible: 'SUMER / COED · SEPLAN-PI',
      updatedAt: 'Entregue · Out/2025',
      description:
        'Painel gerencial complementar ao Atlas Hídrico com consolidação de outorgas federais e estaduais, volumes captados por finalidade de uso, demandas por bacia hidrográfica e subsídios ao Plano Estadual de Gestão Hídrica.'
    },
    {
      id: 'bi-residuos-solidos',
      code: 'BI-04',
      title: 'Atlas Resíduos Sólidos Piauí (Power BI)',
      shortTitle: 'BI Resíduos Sólidos',
      type: 'powerbi',
      category: 'Hídrico & Ambiental',
      status: 'concluido',
      progress: 100,
      featured: false,
      embeddable: true,
      url: 'https://app.powerbi.com/view?r=eyJrIjoiMzYyZmJkOTMtYjk5MS00OTY2LWE2NGMtNGNiMjMzZTk0YjdlIiwidCI6Ijg2NmNkMTY1LWNmNDMtNGYyOS04YjU3LTcxMWFmMmM2ZjM3MSJ9',
      thumb: 'assets/mapas/bi_residuos.jpg',
      scope: 'Diagnóstico Estadual de Resíduos Sólidos',
      tech: 'Microsoft Power BI · PGRS',
      responsible: 'SUMER / SEPLAN · SESB',
      updatedAt: 'Entregue · Dez/2025',
      description:
        'Indicadores consolidados de geração, coleta, destinação e gestão consorciada de resíduos sólidos nos municípios piauienses, estruturando evidências para o encerramento de lixões e soluções de saneamento.'
    },
    {
      id: 'bi-indicadores',
      code: 'BI-05',
      title: 'Painel dos Indicadores Estratégicos',
      shortTitle: 'Painel de Indicadores',
      type: 'powerbi',
      category: 'Governança & Dados',
      status: 'atualizacao_continua',
      progress: 90,
      featured: false,
      embeddable: true,
      url: 'https://app.powerbi.com/view?r=eyJrIjoiZWE5ZGY1YWItZTM0MC00MzFhLWFmY2ItZGM4MTRlNDFlN2MzIiwidCI6IjI0ZGIwOWQ3LTI5MTctNGYzZC04YTUyLTM0YjFiMWIyYTM1OSJ9',
      thumb: 'assets/mapas/indicadores_bi.jpg',
      scope: 'Metas, Compromissos e Governança SUMER',
      tech: 'Microsoft Power BI · Monitoramento',
      responsible: 'SUMER / GEPL · SEPLAN-PI',
      updatedAt: 'Atualização contínua',
      description:
        'Painel executivo de monitoramento dos indicadores setoriais e compromissos prioritários de governo acompanhados pela SUMER/SEPLAN-PI, integrando métricas de energia, mineração, arrecadação e entregas estratégicas.'
    },

    // =========================================================================
    // GRUPO 3: PORTAIS WEB, SISTEMAS & REFERÊNCIAS (4 — 4 IMAGENS ÚNICAS)
    // =========================================================================
    {
      id: 'portal-ambiente-regulatorio',
      code: 'SYS-01',
      title: 'Ambiente Regulatório de Energia',
      shortTitle: 'Ambiente Regulatório',
      type: 'portal',
      category: 'Energia',
      status: 'em_andamento',
      progress: 88,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/ambiente_regulatorio/',
      repoUrl: 'https://github.com/SUMER-SEPLAN/ambiente_regulatorio',
      thumb: 'assets/mapas/ambiente_regulatorio.jpg',
      scope: 'Legislação Nacional & Estadual de Transição Energética',
      tech: 'Web App Interativo · Grafo Regulatório',
      responsible: 'SUMER / COLS · SEPLAN-PI',
      updatedAt: 'Em evolução ativa',
      description:
        'Plataforma interativa de catalogação e análise do arcabouço regulatório do setor elétrico e da transição energética (solar, eólica, hidrogênio verde, geração distribuída e inclusão tarifária), com grafo relacional de normas e repositório aberto no GitHub.'
    },
    {
      id: 'portal-peepi-site',
      code: 'SYS-02',
      title: 'Portal PEEPI — Planejamento Eletroenergético',
      shortTitle: 'Portal PEEPI',
      type: 'portal',
      category: 'Energia',
      status: 'em_andamento',
      progress: 85,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/PEEPI_site/',
      repoUrl: 'https://github.com/SUMER-SEPLAN/PEEPI_site',
      thumb: 'assets/mapas/peepi_site.jpg',
      scope: 'Cadernos Técnicos 01 a 06 · Horizonte 2035',
      tech: 'Portal Web Institucional · PDFs & Dados',
      responsible: 'SUMER / SEPLAN-PI · PNUD',
      updatedAt: 'Em integração de cadernos',
      description:
        'Portal oficial do Planejamento Eletroenergético do Estado do Piauí (PEEPI), centralizando os cadernos técnicos (Diagnóstico, Cenários 2035, Social/IVEL, Ambiental, Zoneamento e Monitoramento), governança institucional e acesso direto ao mapa e dashboard.'
    },
    {
      id: 'portal-peepi-dashboard',
      code: 'SYS-03',
      title: 'Dashboard PEEPI — Painel Social e Elétrico (IVEL)',
      shortTitle: 'Dashboard PEEPI',
      type: 'portal',
      category: 'Energia',
      status: 'em_andamento',
      progress: 80,
      featured: true,
      embeddable: true,
      url: 'https://sumer-seplan.github.io/PEEPI_dashboard/',
      repoUrl: 'https://github.com/SUMER-SEPLAN/PEEPI_dashboard',
      thumb: 'assets/mapas/peepi_dashboard.jpg',
      scope: '224 Municípios · Série 2022–2025 · IVEL',
      tech: 'Web Dashboard · Plotly · IBGE / ANEEL',
      responsible: 'SUMER / COED · SEPLAN-PI',
      updatedAt: 'Caderno 3 publicado · demais em integração',
      description:
        'Dashboard analítico do PEEPI com filtros por ano, município e território de desenvolvimento, apresentando acesso à eletricidade, baixa renda, qualidade de fornecimento, inclusão tarifária e o Índice de Vulnerabilidade Elétrica (IVEL).'
    },
    {
      id: 'ref-pnm-2050',
      code: 'REF-01',
      title: 'Plano Nacional de Mineração 2050 (MME)',
      shortTitle: 'PNM 2050 (MME)',
      type: 'portal',
      category: 'Mineração',
      status: 'referencia',
      progress: 100,
      featured: false,
      embeddable: false,
      url: 'https://www.gov.br/mme/pt-br/assuntos/secretarias/geologia-mineracao-e-transformacao-mineral/pnm-2050',
      thumb: 'assets/mapas/pnm_2050.jpg',
      scope: 'Diretrizes Federais de Longo Prazo · MME',
      tech: 'Portal Oficial Gov.br · MME',
      responsible: 'Ministério de Minas e Energia (Referência)',
      updatedAt: 'Diretriz Nacional',
      description:
        'Instrumento orientador de longo prazo do Ministério de Minas e Energia para o setor mineral brasileiro até 2050, utilizado pela SUMER como referência de alinhamento para a Política Estadual de Mineração e minerais críticos da transição energética.'
    }
  ],

  // ===========================================================================
  // PANORAMA ENERGÉTICO OFICIAL (BEEPI 2025 & PEEPI / SUMER-SEPLAN)
  // ===========================================================================
  energyHighlights: [
    {
      value: '99,76%',
      label: 'Matriz Elétrica Renovável',
      detail: 'Liderança nacional frente à média brasileira de 88,0% (BEEPI 2025).',
      benchmark: 'Brasil: 88,00%'
    },
    {
      value: '107%',
      label: 'Suficiência Energética',
      detail: 'O Piauí deixou de ser importador em 2016 e consolidou-se como exportador líquido de energia limpa.',
      benchmark: 'Exportador líquido'
    },
    {
      value: '7,97 GW',
      label: 'Capacidade Elétrica Total',
      detail: '7.168,8 MW de geração centralizada (~4,4 GW eólica + ~2,1 GW solar) e 806 MW de geração distribuída.',
      benchmark: '101 subestações · 126 mil km de rede'
    },
    {
      value: '16.708 GWh',
      label: 'Eletricidade Exportada',
      detail: 'Energia limpa transmitida ao Sistema Interligado Nacional com projeção de ~90% de renovabilidade OTE até 2030.',
      benchmark: 'OTE 2024: 70,81% → ~90% (2030)'
    }
  ],

  pillars: [
    {
      num: '01',
      title: 'Energia & Transição',
      text: 'Liderança em fontes renováveis, planejamento eletroenergético (PEEPI), Balanço Energético (BEEPI), hidrogênio líquido/verde e inclusão energética.'
    },
    {
      num: '02',
      title: 'Mineração Sustentável',
      text: 'Potencial geológico, Política Estadual de Mineração, aerogeofísica com o SGB, valorização da opala e minerais críticos com governança ambiental.'
    },
    {
      num: '03',
      title: 'Planejamento Estratégico',
      text: 'Estudos técnicos, parcerias com Banco Mundial, PNUD, Consórcio Nordeste e cooperação interestadual (como Desenvolve-SE) para orientar decisões de Estado.'
    },
    {
      num: '04',
      title: 'Governança de Dados',
      text: 'Observatório de Mineração e Energia com WebGIS abertos, painéis Power BI e plataformas regulatórias transparentes para cidadãos e investidores.'
    }
  ],

  // ===========================================================================
  // ESTRUTURA & EQUIPE TÉCNICA SUMER (Organograma Oficial SEPLAN-PI)
  // ===========================================================================
  teamUnits: [
    { sigla: 'SUMER', unit: 'Superintendência de Mineração e Energias Renováveis', members: 'Bruno Casanova Cerullo' },
    { sigla: 'DIMER', unit: 'Diretoria de Mineração e Energias Renováveis', members: 'Gabriela Oliveira Rodrigues' },
    { sigla: 'GEER', unit: 'Gerência de Energias Renováveis', members: 'Hizadora Silva Lima' },
    { sigla: 'GEMR', unit: 'Gerência de Mineração', members: 'Vanessa Rodrigues' },
    { sigla: 'GEPL', unit: 'Gerência de Planejamento e Relações Institucionais', members: 'Mayara Mendes' },
    { sigla: 'COED', unit: 'Coordenação de Estudos e Dados', members: 'João Pedro Barbosa · Lucas Mendes' },
    { sigla: 'COLS / COPP', unit: 'Legislação Setorial, Políticas e Analistas', members: 'Liana Rodrigues · Fabilo de Arruda Leda · Breno Avelar · Lucas Aguiar' }
  ],

  // ===========================================================================
  // 13 NOTÍCIAS VERIFICADAS EM FONTES DIVERSAS (COM FOTOS REAIS PERMANENTES)
  // ===========================================================================
  news: [
    {
      id: 'news-energy-summit-2025',
      featured: true,
      category: 'equipe',
      tag: 'Transição Energética',
      date: '30 JUN 2025',
      source: 'Governo do Piauí · Ascom SEPLAN',
      people: 'Bruno Casanova · Energy Summit 2025 (MIT / RJ)',
      title: 'Superintendente da Seplan participa de evento internacional sobre energias renováveis',
      excerpt:
        'A Seplan representou o Piauí no Energy Summit 2025, realizado no Rio de Janeiro em parceria com o MIT. No painel “Mineração, Sustentabilidade e Transição Energética”, o superintendente Bruno Casanova debateu descarbonização, inovação tecnológica e princípios ESG ao lado do MME e da Vale.',
      quote:
        '“A Seplan está no Energy Summit 2025 de olho no futuro da energia, acompanhando painéis sobre transição energética, inovação, sustentabilidade e investimentos.”',
      url: 'https://www.pi.gov.br/superintendente-da-seplan-participa-de-evento-internacional-sobre-energias-renovaveis/',
      image: 'assets/noticias/news-energy-summit-2025.jpg',
      imageAlt: 'Bruno Casanova, Superintendente da SUMER/SEPLAN-PI, falando no palco Edison Stage do Energy Summit 2025'
    },
    {
      id: 'news-desenvolve-se-mapas-2026',
      featured: false,
      category: 'sergipe',
      tag: 'Cooperação PI–SE',
      date: '23 FEV 2026',
      source: 'Desenvolve-SE · Governo de Sergipe',
      people: 'Lançamento em Aracaju · WebGIS SUMER em Sergipe',
      title: 'Governo de Sergipe lança mapas interativos com dados do setor elétrico e da mineração',
      excerpt:
        'Em cobertura oficial da Desenvolve-SE, Sergipe apresentou os Mapas Interativos Geoelétrico e de Mineração desenvolvidos via cooperação técnica e metodológica com a SEPLAN-PI / Observatório de Dados de Mineração e Energia da SUMER.',
      url: 'https://desenvolve.se.gov.br/governo-de-sergipe-lanca-mapas-interativos-com-dados-do-setor-eletrico-e-da-mineracao-no-estado/',
      image: 'assets/noticias/news-desenvolve-se-mapas-2026.jpg',
      imageAlt: 'Milton Andrade (Desenvolve-SE) apresentando em Aracaju o Mapa de Mineração de Sergipe desenvolvido em parceria com a SUMER/SEPLAN-PI'
    },
    {
      id: 'news-agencia-sergipe-2026',
      featured: false,
      category: 'sergipe',
      tag: 'Cooperação PI–SE',
      date: '06 MAR 2026',
      source: 'Agência Sergipe de Notícias (se.gov.br)',
      people: 'Gabriela Rodrigues · Invista em Sergipe',
      title: 'Mapas interativos reúnem dados estratégicos para investimentos em Sergipe',
      excerpt:
        'O portal oficial do Governo de Sergipe destacou a parceria entre Desenvolve-SE, Seplan-SE e Seplan-PI. Para Gabriela Rodrigues (DIMER/SUMER), “o compromisso é fortalecer decisões baseadas em evidências e transformar dados em investimentos reais”.',
      url: 'https://www.se.gov.br/agencia/noticias/desenvolvimento/mapas_interativos_reunem_dados_estrategicos_para_investimentos_em_sergipe',
      image: 'assets/noticias/news-agencia-sergipe-2026.jpg',
      imageAlt: 'Plataforma Invista em Sergipe exibindo os mapas interativos e painéis BI desenvolvidos em cooperação com a SEPLAN-PI / SUMER'
    },
    {
      id: 'news-180graus-sergipe-2026',
      featured: false,
      category: 'sergipe',
      tag: 'Cooperação PI–SE',
      date: '20 FEV 2026',
      source: 'Portal 180 Graus',
      people: 'Gabriela Rodrigues · Washington Bonfim & Desenvolve-SE',
      title: 'Piauí integra plataforma estratégica de energia e mineração em Sergipe',
      excerpt:
        'Matéria do Portal 180 Graus ressalta o protagonismo metodológico da SUMER/SEPLAN-PI na modelagem técnica e ambiente WebGIS transferidos a Sergipe. “O Piauí se posiciona como vetor para outros estados”, destacou Gabriela Oliveira Rodrigues.',
      url: 'https://180graus.com/noticias/piaui-integra-plataforma-estrategica-de-energia-e-mineracao-em-sergipe-2/',
      image: 'assets/noticias/news-180graus-sergipe-2026.jpg',
      imageAlt: 'Secretário Washington Bonfim (SEPLAN-PI) e Milton Andrade (Desenvolve-SE) em reunião da cooperação técnica Piauí-Sergipe'
    },
    {
      id: 'news-movimento-economico-2025',
      featured: false,
      category: 'observatorio',
      tag: 'Observatórios & Mapas',
      date: '09 JUN 2025',
      source: 'Movimento Econômico (Nordeste)',
      people: 'Observatório de Dados · Energia & Mineração',
      title: 'Piauí lança observatório para atrair investidores em energia e mineração',
      excerpt:
        'Reportagem regional do portal Movimento Econômico destacou o lançamento do Observatório de Dados de Mineração e Energia da SEPLAN/SUMER durante a BEC 2025, unificando o Mapa Geoelétrico e painéis analíticos abertos a investidores.',
      url: 'https://movimentoeconomico.com.br/tecnologia/2025/06/09/piaui-lanca-observatorio-para-atrair-investidores-em-energia-e-mineracao/',
      image: 'assets/noticias/news-movimento-economico-2025.jpg',
      imageAlt: 'Mapa Geoelétrico do Piauí e Mapa de Mineração do Piauí exibidos no Observatório de Dados da SEPLAN/SUMER'
    },
    {
      id: 'news-observatorio-bec-2025',
      featured: false,
      category: 'observatorio',
      tag: 'Observatórios & Mapas',
      date: '06 JUN 2025',
      source: 'Governo do Piauí · Ascom SEPLAN',
      people: 'Bruno Casanova · Lançamento na BEC 2025',
      title: 'Ferramenta inédita apresenta dados de mineração e energia no Piauí',
      excerpt:
        'Na Brazil Energy Conference 2025, o Governo do Piauí lançou oficialmente o Observatório de Dados de Mineração e Energia, reunindo o Mapa Geoelétrico do Piauí e os Painéis Setoriais para orientar investimentos e expansão da rede elétrica.',
      url: 'https://www.pi.gov.br/ferramenta-inedita-apresenta-dados-de-mineracao-e-energia-no-piaui/',
      image: 'assets/noticias/news-observatorio-bec-2025.jpg',
      imageAlt: 'Bruno Casanova apresentando o Mapa Geoelétrico e o Mapa de Mineração do Piauí em tela interativa na Brazil Energy Conference 2025'
    },
    {
      id: 'news-cidadeverde-bec-2025',
      featured: false,
      category: 'observatorio',
      tag: 'Observatórios & Mapas',
      date: '04 JUN 2025',
      source: 'Portal Cidade Verde',
      people: 'Brazil Energy Conference 2025 · Teresina',
      title: 'Piauí destaca potencial energético na Brazil Energy Conference 2025',
      excerpt:
        'Cobertura do Portal Cidade Verde na abertura da Brazil Energy Conference 2025 destacando o lançamento, pela Seplan-PI, do Mapa Geoelétrico do Estado e dos Painéis Setoriais de Mineração e de Energias Renováveis.',
      url: 'https://cidadeverde.com/politica/435815/piaui-destaca-potencial-energetico-na-brazil-energy-conference-2025',
      image: 'assets/noticias/news-cidadeverde-bec-2025.png',
      imageAlt: 'Abertura oficial da Brazil Energy Conference 2025 em Teresina com destaque para as ferramentas de energia da SEPLAN-PI'
    },
    {
      id: 'news-cge-equipe-sumer-2024',
      featured: false,
      category: 'equipe',
      tag: 'Equipe SUMER',
      date: '14 NOV 2024',
      source: 'Portal CGE-PI · Governo do Piauí',
      people: 'Bruno, Thaís Araripe, Hizadora Lima & Mayara Mendes',
      title: 'SEPLAN e CGE avançam em projeto de ampliação de energia no sul do Piauí',
      excerpt:
        'Reunião técnica com Bruno Casanova, Thaís Araripe Dias, Hizadora Silva Lima e Mayara Mendes avançou na subvenção econômica de até R$ 80 milhões (obra total de R$ 153 mi) para reforçar subestações em Uruçuí e Ribeiro Gonçalves.',
      url: 'https://portal.pi.gov.br/cge/2024/11/14/seplan-e-cge-dao-prosseguimento-em-projeto-de-ampliacao-do-fornecimento-de-energia-no-sul-do-piaui/',
      image: 'assets/noticias/news-cge-equipe-sumer-2024.jpg',
      imageAlt: 'Equipe técnica da SUMER/SEPLAN — Bruno Casanova, Thaís Araripe, Hizadora Lima e Mayara Mendes — em reunião com a CGE-PI'
    },
    {
      id: 'news-parceria-sergipe-2025',
      featured: false,
      category: 'sergipe',
      tag: 'Cooperação PI–SE',
      date: '03 DEZ 2025',
      source: 'Governo do Piauí · Ascom SEPLAN',
      people: 'Gabriela Rodrigues · Assinatura ACT Piauí–Sergipe',
      title: 'Piauí firma parceria com Sergipe para o desenvolvimento de painéis de energia e mineração',
      excerpt:
        'A Seplan firmou acordo de cooperação técnica com a Desenvolve-SE para replicar a tecnologia piauiense de mapas interativos e painéis gerenciais da SUMER. Sergipe tornou-se o primeiro estado a adotar o modelo do Observatório do Piauí.',
      url: 'https://www.pi.gov.br/piaui-firma-parceria-com-sergipe-para-o-desenvolvimento-de-paineis-de-energia-e-mineracao/',
      image: 'assets/noticias/news-parceria-sergipe-2025.jpg',
      imageAlt: 'Gabriela Rodrigues (DIMER/SUMER), Secretário Washington Bonfim e representantes da Desenvolve-SE na assinatura do Acordo de Cooperação Técnica'
    },
    {
      id: 'news-hidrogenio-parnaiba-2026',
      featured: false,
      category: 'equipe',
      tag: 'Hidrogênio Verde',
      date: '14 OUT 2026',
      source: 'Governo do Piauí · Ascom SEPLAN',
      people: 'Gabriela & Bruno · Workshop ZPE Parnaíba',
      title: 'Piauí avança nas etapas para implantação de planta-piloto de hidrogênio líquido em Parnaíba',
      excerpt:
        'Com participação de Bruno Casanova Cerullo e Gabriela Oliveira Rodrigues, workshop técnico reuniu Seplan/SUMER, Investe Piauí, NEBRA, Niterra e Rockfin para viabilizar a planta-piloto de hidrogênio líquido com tecnologia japonesa na ZPE.',
      url: 'https://www.pi.gov.br/piaui-avanca-nas-etapas-para-implantacao-de-planta-piloto-de-hidrogenio-liquido-em-parnaiba/',
      image: 'assets/noticias/news-hidrogenio-parnaiba-2026.jpg',
      imageAlt: 'Gabriela Oliveira Rodrigues e delegação técnica da SEPLAN/SUMER, Investe Piauí e parceiros internacionais no workshop de hidrogênio líquido em Parnaíba'
    },
    {
      id: 'news-180graus-pl-mineracao-2025',
      featured: false,
      category: 'mineracao',
      tag: 'Mineração',
      date: '03 FEV 2025',
      source: 'Portal 180 Graus · BrJus',
      people: 'Bruno Casanova · Projeto de Lei da Mineração',
      title: 'Bruno Casanova destaca inovação e sustentabilidade no Projeto de Lei de mineração',
      excerpt:
        'Em entrevista ao 180 Graus durante o encontro “Transformando a Mineração no Piauí”, o superintendente da SUMER detalhou o marco legal estadual voltado à mineração responsável, valorização da opala de Pedro II e parcerias científicas.',
      url: 'https://180graus.com/brjus/bruno-casanova-destaca-inovacao-e-sustentabilidade-no-projeto-de-lei-de-mineracao-do-piaui/',
      image: 'assets/noticias/news-180graus-pl-mineracao-2025.jpg',
      imageAlt: 'Bruno Casanova, Superintendente da SUMER/SEPLAN, durante apresentação das propostas do Projeto de Lei Estadual de Mineração'
    },
    {
      id: 'news-tvmineracao-400-2025',
      featured: false,
      category: 'mineracao',
      tag: 'Mineração',
      date: '11 SET 2025',
      source: 'TV Mineração (Imprensa Nacional)',
      people: 'Bruno Casanova Cerullo · Expansão Mineral +400%',
      title: 'Mineração cresce mais de 400% no Piauí e impulsiona arrecadação',
      excerpt:
        'Portal especializado nacional destacou o salto de mais de 400% na produção e exportação mineral piauiense, repercutindo análises de Bruno Casanova Cerullo (SUMER/SEPLAN) sobre infraestrutura logística e governança da CFEM.',
      url: 'https://tvmineracao.com.br/mineracao-cresce-mais-de-400-no-piaui/',
      image: 'assets/noticias/news-tvmineracao-400-2025.jpg',
      imageAlt: 'Operação de mineração no Piauí em matéria nacional da TV Mineração com dados da SUMER/SEPLAN'
    },
    {
      id: 'news-ranking-energia-pi-2025',
      featured: false,
      category: 'equipe',
      tag: 'Energia Limpa',
      date: '08 SET 2025',
      source: 'Governo do Piauí · Ascom SEPLAN',
      people: 'Bruno Casanova · Liderança em Energia Renovável',
      title: 'Piauí avança no ranking nacional de energia elétrica e lidera geração renovável',
      excerpt:
        'Com 6,774 GW de geração centralizada renovável e o apoio do Atlas Geoelétrico da SUMER/SEPLAN, o Piauí subiu no ranking nacional destacando a atuação de Bruno Casanova Cerullo e do planejamento energético estadual.',
      url: 'https://www.pi.gov.br/piaui-avanca-no-ranking-nacional-de-energia-eletrica-e-lidera-geracao-renovavel/',
      image: 'assets/noticias/news-ranking-energia-pi-2025.jpg',
      imageAlt: 'Complexo Solar Marangatu e subestação de transmissão no Piauí ao pôr do sol'
    }
  ],

  // ===========================================================================
  // 8 ENTREVISTAS E PAINÉIS EM VÍDEO (EQUIPE SUMER + PARCERIA SERGIPE)
  // ===========================================================================
  videos: [
    {
      id: 'Rax2nTGhhos',
      title: 'Piauí lança Mapa Geoelétrico Interativo na BEC 2025',
      channel: 'TV CanalEnergia',
      date: '10 JUN 2025',
      duration: '01:57',
      speaker: 'Bruno Casanova',
      role: 'Superintendente · SUMER/SEPLAN-PI',
      description:
        'Entrevista direta do estande da SEPLAN na Brazil Energy Conference 2025 demonstrando o Mapa Geoelétrico Interativo e como a plataforma orienta investidores e o planejamento territorial de energia.',
      url: 'https://www.youtube.com/watch?v=Rax2nTGhhos'
    },
    {
      id: 'NkrZkQXWW8w',
      title: 'Lançamento dos Mapas Interativos Geoelétrico e de Mineração (SE)',
      channel: 'Desenvolve-SE',
      date: '15 JUN 2026',
      duration: '02:59',
      speaker: 'Gabriela Rodrigues',
      role: 'Diretora DIMER · SUMER/SEPLAN-PI',
      description:
        'Vídeo oficial da Desenvolve-SE com participação de Gabriela Rodrigues destacando a cooperação técnica com a SEPLAN-PI na implantação dos mapas interativos em Sergipe.',
      url: 'https://www.youtube.com/watch?v=NkrZkQXWW8w'
    },
    {
      id: 'rzYLYmfgSXo',
      title: 'TV Atalaia: Plataforma Mapas Interativos de energia e mineração',
      channel: 'TV Atalaia · Record SE',
      date: '23 FEV 2026',
      duration: '02:56',
      speaker: 'Gabriela Rodrigues',
      role: 'Diretora DIMER · SUMER/SEPLAN-PI',
      description:
        'Reportagem da TV Atalaia (Record Sergipe) entrevistando Gabriela Rodrigues sobre a origem do acordo técnico Piauí–Sergipe e a transferência da tecnologia dos observatórios.',
      url: 'https://www.youtube.com/watch?v=rzYLYmfgSXo'
    },
    {
      id: 'dn5Wpp8bQcU',
      title: 'Painel 31: Participação do Piauí na Matriz Energética Nacional',
      channel: 'Brazil Energy Conference',
      date: '12 JUN 2025',
      duration: '1:26:56',
      speaker: 'Bruno, Gabriela, Hizadora Lima & Agnaldo Filho',
      role: 'Equipe Técnica SUMER/SEPLAN-PI & SGB',
      description:
        'Painel completo na BEC 2025 reunindo a equipe da SUMER — Bruno Casanova, Gabriela Rodrigues, Hizadora Lima e Agnaldo Filho — apresentando os pilares energéticos e geológicos do Piauí.',
      url: 'https://www.youtube.com/watch?v=dn5Wpp8bQcU'
    },
    {
      id: 'oQvPxRjy0MU',
      title: 'Mineração: Piauí mapeia exploração sustentável e marco legal',
      channel: 'TV Antares Piauí',
      date: '31 JAN 2025',
      duration: '04:43',
      speaker: 'Thaís Araripe Dias & Bruno Casanova',
      role: 'SUMER / SEPLAN-PI',
      description:
        'Reportagem da TV Antares com Thaís Araripe Dias (então Diretora SUMER), Bruno Casanova e Washington Bonfim detalhando a Política Estadual de Mineração e o mapeamento sustentável.',
      url: 'https://www.youtube.com/watch?v=oQvPxRjy0MU'
    },
    {
      id: '5dRFHjKhOKc',
      title: 'Plano Brasil Nordeste discute desenvolvimento sustentável',
      channel: 'TV Antares Piauí',
      date: '12 SET 2025',
      duration: '02:47',
      speaker: 'Gabriela Rodrigues',
      role: 'Diretora DIMER · SUMER/SEPLAN-PI',
      description:
        'Entrevista sobre a atuação do Piauí no Plano Brasil Nordeste, conectando transição ecológica, governança sustentável de mineração e energia limpa ao desenvolvimento regional.',
      url: 'https://www.youtube.com/watch?v=5dRFHjKhOKc'
    },
    {
      id: 'PywQA5hcT_c',
      title: 'Mineração: Piauí registra aumento de mais de 400% na exportação',
      channel: 'TV Antares Piauí',
      date: '11 SET 2025',
      duration: '02:41',
      speaker: 'Bruno Casanova Cerullo',
      role: 'Superintendente · SUMER/SEPLAN-PI',
      description:
        'Balanço da expansão recorde das exportações minerais piauienses, arrecadação da CFEM para os municípios e sinergia logística com o Porto Piauí.',
      url: 'https://www.youtube.com/watch?v=PywQA5hcT_c'
    },
    {
      id: 'x9_v5aywdpY',
      title: 'Piauí desponta como novo polo da mineração (ferro e níquel)',
      channel: 'TV Alepi Oficial',
      date: '17 NOV 2025',
      duration: '02:10',
      speaker: 'Bruno Casanova Cerullo',
      role: 'Superintendente · SUMER/SEPLAN-PI',
      description:
        'Entrevista à TV Assembleia (Alepi) sobre o crescimento de mais de 400% no setor mineral do Piauí, reservas estratégicas de ferro e níquel e segurança jurídica para investimentos.',
      url: 'https://www.youtube.com/watch?v=x9_v5aywdpY'
    }
  ]
};
