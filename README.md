# Tour Asia

Landing page de uma agência de viagens fictícia focada em destinos asiáticos
(Japão, China, Coreia e Tailândia). Projeto simples em **HTML + CSS + JavaScript
puro**, sem frameworks nem build step — basta abrir o `index.html`.

🔗 **Demo online:** https://marcolino1512.github.io/viagem-1/

## Estrutura do projeto

```
├── index.html      # Marcação de todas as seções da página
├── style.css       # Todo o estilo, incluindo responsivo/mobile
├── main.js         # Comportamento (preloader, menu, formulário, etc.)
├── img/            # Imagens usadas no site
└── README.md
```

## Seções da página

| Seção            | Âncora      | Conteúdo                                             |
|------------------|-------------|-------------------------------------------------------|
| Home (hero)      | `#home`     | Banner principal com título, menu e prévia dos destinos |
| About            | `#about`    | Texto institucional + estatísticas (anos de experiência, destinos, viajantes) |
| Tour             | `#tour`     | Grade de cards com os 4 destinos (Japão, China, Coreia, Tailândia) |
| Contact          | `#contact`  | Informações de contato + formulário                    |
| Footer           | —           | Links rápidos, redes sociais e ano de copyright automático |

## Funcionalidades

- **Tela de carregamento (preloader):** como a página tem várias imagens,
  um overlay de loading é exibido enquanto tudo carrega e some suavemente
  quando o `window` termina de carregar (`main.js`, seção 1).
- **Menu mobile (off-canvas):** ícone de hambúrguer que abre um menu lateral
  em telas pequenas, fecha ao clicar em um link ou pressionar `Esc`.
- **Animação de entrada (reveal on scroll):** seções aparecem suavemente ao
  entrar na tela, usando `IntersectionObserver` (mais leve que ouvir o
  evento `scroll` diretamente).
- **Botão "voltar ao topo".**
- **Formulário de contato** com validação simples no navegador (campos
  obrigatórios + formato de e-mail). **Não há back-end** — o envio é apenas
  simulado (ver comentário `Ponto de integração com um back-end real` em
  `main.js`). Para receber e-mails de verdade, integre com um serviço como
  Formspree, EmailJS, ou um endpoint próprio.
- **Totalmente responsivo**, do celular pequeno (~360px) até desktop.

## Sobre a performance ("página pesada")

As imagens originais em `img/` chegavam a **~20MB no total** (algumas fotos
de destino passavam de 4–6MB cada), o que deixava o carregamento bem lento,
principalmente no celular. Elas foram redimensionadas e recomprimidas
(mantendo boa qualidade visual), reduzindo o total para menos de **2MB**.
Além disso:

- Imagens fora da primeira dobra usam `loading="lazy"`.
- O preloader garante que o usuário veja um feedback visual claro em vez de
  uma página "quebrada" enquanto os recursos carregam.

Se novas fotos forem adicionadas, procure exportá-las já em torno de
**1600–1920px de largura** e qualidade JPEG 70–80% — evita repetir o mesmo
problema.

## Como rodar

Não precisa de instalação. Basta abrir o `index.html` no navegador, ou,
para evitar eventuais bloqueios do navegador com arquivos locais, servir a
pasta com um servidor simples:

```bash
# Python
python -m http.server 8080

# Node
npx serve .
```

Depois acesse `http://localhost:8080`.

## Customização rápida

- **Textos e links:** editar diretamente em `index.html`.
- **Cores principais:** o verde usado no site é `#467b63` (destaques) e
  `#1f3d30` (fundo escuro das seções Tour/Contact/Footer) — procurar por
  esses valores em `style.css` para trocar a paleta.
- **Fontes:** `Roboto` (texto) e `Bauhaus 93` (títulos), carregadas via
  Google Fonts e um serviço de webfont externo no `<head>` do `index.html`.
- **Novo destino no Tour:** duplicar um `<article class="tour-card">` em
  `index.html` e adicionar a imagem correspondente em `img/`.

## Limitações conhecidas

- O formulário de contato não envia e-mails reais (apenas front-end).
- Os links de redes sociais (`href="#"`) precisam ser substituídos pelas
  URLs reais.
- O menu principal (`.banner .nav`) só existe dentro da seção Home; ao
  rolar a página, a navegação fica disponível novamente no rodapé.
