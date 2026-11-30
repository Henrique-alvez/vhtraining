# VH TRAINING CENTER | Website Oficial

Website institucional de alto padrão desenvolvido para a **VH Training Center**, focado em performance esportiva, futebol, preparação física e reabilitação.

O projeto foi construído seguindo fielmente a referência visual e identidade de marca (paleta de cores #050505, #086BFF, #003BB5, #171717, #FFFFFF), incorporando animações cinematográficas com **GSAP**, **ScrollTrigger**, **Lenis Smooth Scroll**, efeitos **3D Tilt**, iluminação neon, tipografia esportiva e microinterações de alto impacto.

---

## ⚡ Estrutura do Projeto

```text
VH/
├── assets/
│   ├── images/
│   │   ├── hero-player.svg    # Imagem vetorial esportiva de fallback
│   │   └── service-card.svg   # Fallback de serviços
│   ├── logo.svg               # Logo vetorizada oficial VH Training Center
│   └── favicon.svg            # Favicon oficial
├── css/
│   ├── variables.css          # Design tokens (cores, fontes, sombras, raios, clamps)
│   ├── base.css               # Reset, normalização, tipografia, custom cursor
│   ├── header.css             # Navbar fixa, efeito glassmorphism e menu mobile drawer
│   ├── hero.css               # Seção Hero cinematográfica com headline esportiva
│   ├── benefits.css           # Faixa horizontal com 4 destaques esportivos
│   ├── about.css              # Seção sobre com grid de fotos e marca d'água VH
│   ├── services.css           # Cards 3D Tilt interativos com zoom e neon
│   ├── process.css            # Timeline de 3 etapas com circuito iluminado
│   ├── testimonials.css       # Carrossel de depoimentos com atleta de alta intensidade
│   ├── cta.css                # Seção CTA com iluminação neon e kettlebell
│   ├── footer.css             # Rodapé completo e botão flutuante de WhatsApp
│   ├── modal.css              # Modal interativo para agendamento de avaliações
│   ├── animations.css         # Animações de laser, pulso neon e rotações esportivas
│   └── responsive.css         # Media queries para 360px, 390px, 430px, 768px, 1024px, 1366px, 1920px
├── js/
│   ├── particles.js           # Linhas de velocidade atléticas e partículas em canvas
│   ├── tilt.js                # Efeito 3D Tilt com física e iluminação dinâmica
│   ├── carousel.js            # Carrossel com touch/swipe, dots e autoplay
│   ├── modal.js               # Gerenciador do modal e formatação de mensagem WhatsApp
│   ├── animations.js          # Sequência de entrada GSAP e triggers de scroll
│   └── main.js                # Inicialização, scroll suave Lenis e cursor
├── vercel.json                # Configurações de deploy para Vercel
├── .gitignore                 # Arquivos ignorados pelo Git
├── index.html                 # Estrutura semântica HTML5 completa
└── README.md                  # Documentação técnica
```

---

## 🚀 Como Executar o Projeto

1. **Abertura Direta no Navegador:**
   - Dê um duplo clique no arquivo `index.html` ou abra-o em qualquer navegador moderno (Chrome, Edge, Safari, Firefox).

2. **Via Live Server (VS Code / IDE):**
   - Com a extensão *Live Server* ou equivalente, clique com o botão direito em `index.html` e selecione *Open with Live Server*.

3. **Deploy no Vercel:**
   - O arquivo `vercel.json` já está configurado com regras de cabeçalho `Referrer-Policy: no-referrer` para garantir que todas as imagens sejam servidas sem bloqueio.

4. **Deploy no GitHub Pages:**
   - Todos os caminhos de arquivos são relativos (`assets/...`, `css/...`, `js/...`), funcionando perfeitamente em subdiretórios de repositório (ex: `https://usuario.github.io/repo/`).

---

## 📱 Responsividade e Performance (Zero Travamentos)

- **Scroll Nativo 120Hz no Celular:** A emulação JS de scroll (*Lenis*) foi ativada exclusivamente em desktops. No celular e tablet, o scroll roda no thread nativo do navegador a 60/120Hz, eliminando qualquer sensação de travamento ou atraso.
- **Canvas Inteligente:** O canvas de linhas de velocidade (`particles.js`) pausa sua renderização automaticamente via *IntersectionObserver* sempre que a tela do Hero sai de vista, economizando 100% de GPU e bateria.
- **Sem Zoom no iPhone:** Inputs configurados com 16px para evitar que o iOS Safari aplique zoom automático indevido ao clicar em campos de texto.
- **Imagens 100% Garantidas:** Adicionada diretiva `<meta name="referrer" content="no-referrer">`, atributo `referrerpolicy="no-referrer"` e manipuladores `onerror` apontando para arquivos SVG locais caso haja queda de conexão.
