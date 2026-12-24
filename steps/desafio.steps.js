import { expect } from '@playwright/test';
import { Given, When } from '../support/bdd.js';
import { BancoQaPage } from '../pages/BancoQaPage.js';
import { UsuariosApi } from '../api/UsuariosApi.js';
import { ContaApi } from '../api/ContaApi.js';

When('abro o Banco QA', async ({ page }) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.abrir();
});

When('deposito {int} no Banco QA', async ({ page }, valor) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.depositar(valor);
});

Given('que faço login pela API com o usuário do arquivo .env', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  const resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  expect(resposta.status()).toBe(200);
  const corpo = await resposta.json();
  ctx.token = corpo.accessToken;
});

When('deposito {int} pela API', async ({ request, ctx }, valor) => {
  const contaApi = new ContaApi(request);
  ctx.resposta = await contaApi.depositar(ctx.token, valor, 'Depósito pelo desafio');
  ctx.corpo = await ctx.resposta.json();
});
