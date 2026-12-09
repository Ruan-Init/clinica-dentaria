# 🦷 Clínica Dentária Sorriso Perfeito

Landing page de uma clínica odontológica, feita com **Next.js 15**, **React**, **TypeScript** e **Tailwind CSS**.

🌐 **Demo online:** https://clinica-dentaria-ruan-inits-projects.vercel.app

## ✨ O que o site tem

- **Hero** — banner com a chamada *"Seu Sorriso, Nossa Prioridade"* e botão para agendar consulta
- **Serviços** — Limpeza, Clareamento, Ortodontia e Implantes
- **Sobre nós** — apresentação da clínica
- **Contato** — formulário de contato
- **Rodapé** — endereço, telefone, e-mail e redes sociais

> Os dados de endereço, telefone e e-mail exibidos no site são exemplos (Rua Exemplo, 123 — São Paulo/SP). O formulário de contato é apenas visual: não há envio de e-mail configurado.

## 🛠️ Tecnologias

- [Next.js 15](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)

## 🚀 Como rodar

### Pré-requisitos

- Node.js 18+ e npm

### Passos

```bash
# Clone o repositório
git clone https://github.com/Ruan-Init/clinica-dentaria.git
cd clinica-dentaria

# Instale as dependências
npm install

# Rode em modo de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Outros scripts

- `npm run build` — gera o build de produção
- `npm start` — roda o build de produção
- `npm run lint` — verificação com ESLint

## 📁 Estrutura do projeto

```text
clinica-dentaria/
├── app/
│   ├── globals.css     # Estilos globais (Tailwind)
│   ├── layout.tsx      # Layout raiz
│   └── page.tsx        # Página única (landing page)
├── public/
│   ├── banner.jpg      # Imagem do hero
│   └── logo.png        # Logo da clínica
├── package.json
└── tailwind.config.ts
```

## 📝 Licença

Projeto pessoal / de demonstração.
