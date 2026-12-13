---
id: v0-5-2-changelog-otimizacao-e-armazenamento
title: Mesa Mais Leve, Carregamento Ágil & Faxina Inteligente
subtitle: Abertura mais rápida das aventuras, menos consumo de rede durante a sessão e controle de disco no Painel IAM
category: changelog
updateBadge: FEATURE UPGRADE
version: 0.5.2
relatedPostId: v0-5-2-feed-otimizacao-e-armazenamento
pinned: false
publishedAt: 2026-12-12T15:56:00-03:00
---
A versão **v0.5.2** entrega um pacote amplo de otimizações de desempenho, economia de banda em tempo real e manutenção segura de armazenamento para anfitriões da plataforma.

## O que mudou nesta atualização

- **Carregamento Sob Demanda na Mesa e no Editor de Mapas (`Code-Splitting`):**
  - **Impacto prático:** ao abrir uma aventura ou conectar pelo celular, o navegador baixa apenas o essencial para exibir o mapa e o controle imediato da sessão. Recursos secundários — como ficha detalhada de criaturas, player de trilha sonora, crônicas/mural, veículos, missões, modais de recorte/handout e ferramentas avançadas de iluminação e calibração — passam a ser carregados sob demanda ao abrir cada painel.
  - **Limpeza de rotas legadas:** páginas antigas fora de uso foram removidas para manter o pacote da aplicação mais enxuto.
- **Sincronismo Seletivo & Consultas Otimizadas:**
  - **Catálogo da campanha sem recargas redundantes:** alterações rotineiras na aventura não disparam mais novas consultas completas do catálogo quando não houve mudança em fichas, itens ou veículos da campanha, reduzindo o tráfego de rede em mesas com vários jogadores conectados.
  - **Consultas consolidadas em Feed e Moldes:** a leitura do **Feed** da comunidade e da biblioteca de **Moldes e Regras** foi otimizada para responder com agilidade mesmo em servidores com histórico extenso.
- **Nova Aba `Armazenamento` no Painel IAM (Super Admin):**
  - **Onde acessar:** no menu lateral esquerdo, abra **Painel IAM** e selecione a nova aba **Armazenamento**.
  - **Como usar:** visualize o tamanho ocupado pelo banco de dados, backups, anexos sociais e mídias de mesa; utilize **Limpar Mídia Órfã** para remover apenas arquivos sem vínculo ativo em campanhas, acervo pessoal, mensagens ou postagens (preservando todo material em uso); e execute **Compactar Banco de Dados** para recuperar espaço livre após exclusões.
- **Campo de Treinamento Atualizado:**
  - A lição administrativa do **Painel IAM** foi atualizada para documentar a nova aba de gestão e manutenção de **Armazenamento**.
