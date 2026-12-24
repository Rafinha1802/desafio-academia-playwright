# Desafio Banco QA - Playwright + Cucumber

Projeto de testes automatizados (tela e API) da plataforma Testa aí QA usando Playwright, playwright-bdd e JavaScript.

## Pré-requisitos

- Node.js 20.12 ou superior

## Instalação

```bash
npm install
npx playwright install chromium
```

## Configuração do `.env`

Copie o arquivo `.env.example` para `.env` na raiz do projeto e preencha com seu usuário cadastrado no site:

```env
USUARIO_EMAIL=seu.email@teste.com
USUARIO_SENHA=sua_senha
```

## Como rodar

Rodar apenas os testes do desafio (`@desafio`):

```bash
npm test -- --grep "@desafio"
```

Rodar com o navegador aberto:

```bash
npm run test:headed -- --grep "@desafio"
```

Rodar todos os testes do projeto:

```bash
npm test
```

Abrir o relatório de execução:

```bash
npm run report
```
