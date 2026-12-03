# Palivo Tattoo V3

Versão multipágina estática, mobile-first, pronta para GitHub + Cloudflare Pages.

## Páginas
- `/` Home
- `/projeto/` triagem → WhatsApp
- `/projetos/` projetos autorais/promocionais (em breve)
- `/cuidados/` resumo do protocolo pós-tattoo

## Mídias
- 19 fotos reais do portfólio convertidas para WebP
- foto institucional e foto de trabalho
- 3 vídeos otimizados e sem áudio para background
- logo em WebP

## Funcionalidades
- portfólio horizontal com scroll-snap
- desktop: hover recupera cor
- mobile: card central recupera cor automaticamente
- fade lateral na galeria
- formulário em 4 etapas com celular/WhatsApp
- Zoho Forms para anamnese
- localizações de Jacobina, Ourolândia e Umburanas
- GA4 G-HSJXMCBCYZ
- SEO básico, robots e sitemap

## Antes de trocar o domínio
Teste primeiro no pages.dev, especialmente vídeo, formulário, links de Maps e visual em iPhone/Android.


## Correção V3.1
Todos os caminhos de CSS, JS, imagens, vídeos e páginas internas foram convertidos para caminhos relativos, permitindo abrir `index.html` diretamente no computador e também publicar no Cloudflare Pages.


## V3.2
- Adicionado "Início" ao menu.
- Adicionado "Localização" ao menu, apontando para a seção das três cidades.
- Logo do topo substituída pela nova versão enviada e ampliada.
- Instagram e WhatsApp agora usam ícones das marcas.
- Região do corpo também passou a ser obrigatória; todos os campos do formulário são validados antes do WhatsApp.
- Item de remoção de seção pendente: o print correspondente não chegou junto à solicitação.


## V3.3
- Ícones de Instagram e WhatsApp migrados para Font Awesome Brands.
- Botão flutuante do WhatsApp não abre mais conversa diretamente: leva ao formulário.
- WhatsApp do rodapé também leva ao formulário.
- CTAs de contato/orçamento passam obrigatoriamente pela página `projeto/`.
- O WhatsApp só é aberto após a validação e envio do formulário.


## V3.4
- Dourado mais presente e brilhante, mantendo visual premium.
- Botões principais receberam gradiente metálico e brilho em hover.
- Bordas, campos ativos, progresso, menu, cards e portfólio ganharam detalhes dourados sutis.
- Efeito aplicado com moderação para preservar o fundo escuro e a identidade sofisticada.


## V3.5 — correção crítica
- Corrigido erro de sintaxe em `script.js` que impedia animações e fazia textos/legendas permanecerem invisíveis.
- Sistema de animação agora é fail-safe: textos ficam visíveis por padrão, mesmo se JavaScript falhar.
- Mantidos dourado premium, Font Awesome Brands e funil CTA → formulário → WhatsApp.
- Conferidas as 19 legendas do portfólio.


## V3.6
- Removida da Home a seção "Experiência — Do projeto à pele".
- Removido junto o card "Processo criativo — História vira composição".
- Restante da V3.5 preservado.


## V3.3.3
- Localizações de Ourolândia e Umburanas sempre disponíveis via Google Maps.
- Portfólio pausa durante toque ou clique mantido sobre as fotos e retoma ao soltar, sem salto.
- Mantidos loop, ordem aleatória, rolagem vertical e preferência por movimento reduzido.
- Alterações apenas no site estático. Sem SQL, publicação ou push nesta entrega.

Validação V3.3.3: 26 verificações locais de pausa/retomada, cancelamento, múltiplos toques, loop, movimento reduzido e mapas. Conferência visual em navegador desktop. Sem teste em aparelho Android físico.

Artes promocionais no PC: corrigido arraste iniciado sobre as imagens, com limiar para diferenciar clique e arraste; rodinha do mouse navega lateralmente e libera a página nas extremidades. Barra horizontal discreta apenas para ponteiro preciso. Gestos nativos de toque mantidos.

Validação adicional das artes: 19 verificações de arraste, clique simples, toque nativo, rodinha, limites, modificadores e cancelamento. Navegador desktop confirmou arraste sobre imagem, rodinha sem mover a página e ampliação por clique simples.


## V3.3.4
Portfólio inicial agora aceita arraste horizontal nos dois sentidos por toque ou mouse, além de manter pausa ao segurar e retomada automática a partir da posição escolhida. O loop funciona também ao arrastar para trás antes do primeiro item. Rolagem vertical da página e zoom por pinça preservados. Gesto horizontal do trackpad, Shift + rodinha e teclas esquerda/direita também navegam. Movimento reduzido mantém apenas navegação manual.
Localizações e melhorias anteriores das artes promocionais preservadas. Não precisa de SQL; entrega em ZIP sem publicação.

Validação V3.3.4: 53 verificações de lógica, gestos e mapas em DOM simulado. Prévia em navegador desktop confirmou arraste nos dois sentidos, pausa e retomada. Toque testado por eventos simulados, sem aparelho físico.
