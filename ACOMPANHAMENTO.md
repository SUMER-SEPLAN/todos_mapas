# Acompanhamento do Projeto — Portal Projetos Digitais SUMER (`portal_sumer`)

> **Isolamento garantido:** Todos os novos arquivos estão exclusivamente dentro de `c:\Users\lucas.silva\Code\todos_mapas\portal_sumer\`.
> - Nenhum arquivo original da raiz de `todos_mapas` foi modificado.
> - Nenhum arquivo do Drive da SUMER (`H:\Meu Drive`) foi criado, alterado ou removido (acesso estritamente somente leitura).

---

## 1. Visão Geral & Direção Visual (Nível 3 + Energia)

Repaginação completa do portal de mapas para um **Hub Institucional de Projetos Digitais da SUMER/SEPLAN-PI**, inspirado nos referenciais de design **Nível 3** (`ARTOOLS.PRO` / Design System primeiro, sem gradientes genéricos) e na coreografia editorial de sites premiados (`ORYZO` / `RiseClub`):

- **Barra Superior Institucional (`C:\projetos\PEEPI_dashboard`):** Réplica fiel da `.seplan-apps-bar` (`84px`, azul oficial do Piauí `#0b4ea2`), com **Logo do Governo do Piauí** à esquerda, título **"Projetos Digitais SUMER"** centralizado e **Logo oficial da SUMER** à direita.
- **Ritmo Arquitetural Claro ↔ Escuro:**
  - *Hero Editorial Claro (`#F5F4F0`)*: Tipografia de contraste sólido + contorno vazado (`Inteligência Energética do Piauí`), contorno real em SVG do Estado do Piauí com rede energética interativa em Canvas, chips de telemetria real (BEEPI 2025 / PEEPI) e transição com `blur` suave ao rolar.
  - *Estúdio Cinema Escuro (`#0B1018`)*: **Máxima visibilidade aos 12 Mapas Interativos** logo após o Hero, com navegador lateral de projetos, barra superior em vidro fosco (`backdrop-filter: blur`), modo **Tela Cheia** (com troca de projeto dentro da tela cheia!), **Copiar Link Original**, **Compartilhar** (modal com deep-link, WhatsApp, LinkedIn e Web Share API), descrição técnica e badge de status.
  - *Bento Grid Arquitetural (`1px` hairlines)*: Painéis Power BI (embutíveis no visualizador interativo) + Portais Web (`Ambiente Regulatório`, `PEEPI Site`, `PEEPI Dashboard`) + Referência Nacional (`PNM 2050`).
  - *Painel de Acompanhamento de Status*: Visão consolidada com filtros por status (`Concluído`, `Atualização Contínua`, `Em Andamento`, `Em Construção`, `Pausado`, `Referência`) e por tipo de entrega.
  - *Panorama Energético do Piauí (BEEPI 2025 / SUMER)*: Indicadores oficiais comparativos Piauí × Brasil e os 4 Pilares + Compromissos de Governo.
  - *Na Mídia & Entrevistas em Vídeo*: 6 matérias oficiais verificadas (`pi.gov.br`) com fotos reais de eventos de **Bruno Casanova** e **Gabriela Rodrigues** + 4 entrevistas/painéis reais do YouTube com player modal sob demanda.
  - *Rodapé Monumental*: Identidade institucional Governo do Piauí · SEPLAN · SUMER com wordmark arquitetural de ponta a ponta.
- **Acento Energético Único e Disciplinado:** Âmbar Solar (`#E59A24`) aliado ao Azul Institucional do Piauí (`#0B4EA2`) e Verde Energia Limpa (`#10B981`) apenas para status/telemetria — zero estética "AI slop" roxa/ciano.

---

## 2. Etapas de Execução (Checklist de Progresso)

- [x] **Etapa 1 — Exploração e Referências:** Leitura de `todos_mapas`, `PEEPI_dashboard`, `PEEPI_site`, `ambiente_regulatorio`, apresentações oficiais no `H:\Meu Drive` (somente leitura) e análise visual + transcrição dos 2 vídeos de referência do YouTube (Nível 3 e sites premiados 3D/editoriais).
- [x] **Etapa 2 — Pesquisa de Notícias, Fotos Reais e Vídeos:** Curadoria e verificação visual no navegador de 6 notícias oficiais (`pi.gov.br`, URLs permanentes sem expiração) com fotos reais de eventos de **Bruno Casanova** e **Gabriela Rodrigues**, 4 entrevistas/painéis verificados no YouTube e confirmação ao vivo das páginas GitHub Pages da `SUMER-SEPLAN`.
- [x] **Etapa 3 — Estrutura da Pasta Nova e Base de Dados:** Criação de `portal_sumer/`, cópia de logos SVGs oficiais (`logo-governo-piaui-white.svg`, `logo-sumer-white.svg`, `logo-seplan-white.svg`), miniaturas dos 12 mapas, contorno SVG oficial do Piauí e criação de `data/projects.js` e deste `ACOMPANHAMENTO.md`.
- [x] **Etapa 4 — Layout Principal, Barra Superior e Hero Energético:** Construção do `index.html`, Design System completo (`css/tokens.css`, `css/styles.css`), barra institucional SEPLAN/Piauí/SUMER e Hero interativo com rede elétrica do Piauí em Canvas/SVG (`js/hero-grid.js`).
- [x] **Etapa 5 — Estúdio de Mapas, Painéis Power BI e Painel de Status:** Navegação completa pelos 21 projetos (`js/app.js`), visualização com destaque máximo para os 12 Mapas, galeria visual exclusiva de mapas, suporte a Tela Cheia + troca de mapa em tela cheia, Copiar Link, Modal de Compartilhamento, Bento Grid de BI/Sistemas e Tabela de Status filtrável.
- [x] **Etapa 6 — Panorama Energético, Notícias Reais e Entrevistas em Vídeo:** Integração dos dados oficiais BEEPI 2025/SUMER, comparativo Piauí × Brasil, 4 pilares institucionais, grid editorial de **7 notícias verificadas** (`pi.gov.br` + `uespi.br`) com fotos reais de eventos de Bruno Casanova e Gabriela Rodrigues e galeria de **4 entrevistas/painéis do YouTube** com modal theater.
- [x] **Etapa 7 — Verificação Final no Navegador (Desktop 1440×900 & Mobile 390×844):** Todos os fluxos validados com **0 erros de console/rede**, **40/40 imagens carregadas**, estúdio de mapas + Power BI + Portais funcionando, tela cheia com troca interna de projetos, copiar link + modal de compartilhamento, filtros de status e responsividade 100% sem overflow horizontal.

### Notas da Auditoria QA (Concluída)
- Corrigido override de `[hidden]` no botão `GitHub` (exibido apenas em projetos com repositório, como `Ambiente Regulatório`, `PEEPI Site` e `PEEPI Dashboard`).
- Corrigido comportamento do grid CSS no mobile (`minmax(0, 1fr)`) para rolagem horizontal fluida do menu de mapas e centralização correta do iframe.
- Adicionada 7ª notícia oficial (`UESPI + SEPLAN` com foto de Bruno Casanova e Gabriela Rodrigues juntos) para fechamento simétrico da grade 3×2 no desktop.
- Ajustado rodapé monumental (`SUMER · PIAUÍ`) e dock dos chips de telemetria no Hero para exibição sem cortes em telas de 390px.

### Atualização — Rodada 2 (Equipe Completa, Fontes Externas & 21 Imagens Exclusivas)
- **Zero imagens repetidas (21/21 capas únicas):**
  - `MAP-04` (*Levantamento Aerogeofísico SGB*): arte exclusiva com **avião bimotor de levantamento aerogeofísico** equipado com sensor magnetométrico na cauda sobrevoando a Bacia do Parnaíba (`assets/mapas/levantamento_sgb.jpg`).
  - `MAP-02` (*Mapa Eletroenergético PEEPI Piauí*): arte exclusiva de subestação de alta tensão e corredores de transmissão renovável ao pôr do sol (`assets/mapas/peepi_pi.jpg`).
  - Capas exclusivas e alinhadas também para todos os 5 Painéis Power BI e 4 Portais/Sistemas (`bi_energia.jpg`, `bi_mineracao.jpg`, `bi_hidrico.jpg`, `bi_residuos.jpg`, `indicadores_bi.jpg`, `ambiente_regulatorio.jpg`, `peepi_site.jpg`, `peepi_dashboard.jpg`, `pnm_2050.jpg`), exibidas inclusive no topo dos cards do Bento Grid.
- **13 notícias verificadas em 9 fontes diferentes (com filtro por tema):**
  - *Parceria Piauí–Sergipe (4):* **Desenvolve-SE**, **Agência Sergipe de Notícias (`se.gov.br`)**, **Portal 180 Graus** e **Governo do Piauí**.
  - *Observatórios & Mapas (3):* **Movimento Econômico**, **Portal Cidade Verde** e **Governo do Piauí (BEC 2025)**.
  - *Equipe SUMER & Energia (4):* **Portal CGE-PI** (foto da equipe: Bruno Casanova, Thaís Araripe, Hizadora Lima e Mayara Mendes), **Governo do Piauí** (Energy Summit + Hidrogênio Líquido ZPE Parnaíba) e **UESPI** (Bruno Casanova & Gabriela Rodrigues).
  - *Mineração (2):* **Portal 180 Graus (BrJus)** e **TV Mineração**.
- **8 entrevistas e painéis verificados no YouTube (6 canais):** TV CanalEnergia, Desenvolve-SE, TV Atalaia (Record SE), Brazil Energy Conference (Painel 31 com Bruno, Gabriela, Hizadora Lima e Agnaldo Filho), TV Antares Piauí (incluindo Thaís Araripe Dias) e TV Alepi Oficial.
- **Faixa Institucional "Equipe SUMER / SEPLAN-PI":** organograma oficial das gerências, coordenações e analistas da superintendência (`SUMER`, `DIMER`, `GEER`, `GEMR`, `GEPL`, `COED`, `COLS/COPP`).

---

## 3. Como Editar o Status, Descrição ou Adicionar Projetos Depois

Todos os dados do portal ficam centralizados em um único arquivo organizado:
**`portal_sumer/data/projects.js`**

Para alterar o status de qualquer projeto, basta mudar o campo `status` para um destes valores:
| Código | Rótulo Exibido | Uso sugerido |
| :--- | :--- | :--- |
| `'concluido'` | **Concluído** | Entregue e publicado em versão final |
| `'atualizacao_continua'` | **Atualização Contínua** | Publicado e alimentado continuamente com novos dados |
| `'em_andamento'` | **Em Andamento** | Em desenvolvimento ativo / consolidação |
| `'em_construcao'` | **Em Construção** | Protótipo ou primeira versão pública em montagem |
| `'pausado'` | **Pausado** | Projeto temporariamente pausado / aguardando insumos |
| `'referencia'` | **Referência Nacional** | Portal/estudo externo de referência setorial |

Você também pode editar `progress` (`0` a `100`), `description`, `updatedAt`, `responsible` e `url` no mesmo objeto do projeto.

---

## 4. Inventário dos 21 Projetos Mapeados

### Mapas Interativos (12 — Visibilidade Prioritária)
1. **Mapa Geoelétrico do Piauí** (`QGIS_ENERGIA`) — Energia
2. **Mapa Eletroenergético PEEPI Piauí** (`PEEPI_mapa`) — Energia
3. **Mapa de Mineração do Piauí** (`QGIS_MINERACAO`) — Mineração
4. **Levantamento Geológico SGB** (`levantamento_sgb`) — Mineração
5. **Atlas de Recursos Hídricos (WebGIS)** (`QGIS_HIDRICO`) — Hídrico & Ambiental
6. **Mapa de Resíduos Sólidos do Piauí** (`QGIS_RESIDUOS`) — Hídrico & Ambiental
7. **Mapa Agrícola do Piauí** (`QGIS_AGRO`) — Território & Obras
8. **Mapa de Obras do Piauí** (`QGIS_OBRAS`) — Território & Obras
9. **Política de Desenvolvimento Rural** (`QGIS_POLI_DES_RURAL`) — Território & Obras
10. **Mapa de Turismo do Piauí** (`QGIS_TURISMO`) — Território & Obras
11. **Mapa Geoelétrico de Sergipe** (`QGIS_ENERGIA_SE`) — Energia (ACT Desenvolve-SE)
12. **Mapa de Mineração de Sergipe** (`QGIS_MINERACAO_SE`) — Mineração (ACT Desenvolve-SE)

### Painéis Power BI (5)
13. **Painel de Energia (Power BI)**
14. **Painel de Mineração (Power BI)**
15. **Atlas Recursos Hídricos (Power BI)**
16. **Atlas Resíduos Sólidos Piauí (Power BI)**
17. **Painel dos Indicadores (Power BI)**

### Portais Web, Sistemas & Referências (4)
18. **Ambiente Regulatório de Energia** (Site GitHub Pages + Repositório GitHub `SUMER-SEPLAN/ambiente_regulatorio`)
19. **Portal PEEPI — Planejamento Eletroenergético** (`sumer-seplan.github.io/PEEPI_site/`)
20. **Dashboard PEEPI — Painel Social e Elétrico (IVEL)** (`sumer-seplan.github.io/PEEPI_dashboard/`)
21. **Plano Nacional de Mineração 2050 (MME)** (`gov.br/mme/.../pnm-2050`)

---

## 5. Como Substituir o Projeto Original Quando Estiver Pronto

Quando aprovar a nova versão dentro de `portal_sumer/`:
1. Faça um backup (ou branch git) dos arquivos atuais da raiz de `todos_mapas/`.
2. Copie todo o conteúdo de `portal_sumer/` (`index.html`, `css/`, `js/`, `data/`, `assets/`) para a raiz de `todos_mapas/`.
3. Remova `portal_sumer/` (se não quiser duplicar) e faça `git add` / `git commit` / `git push` para publicar no GitHub Pages!
