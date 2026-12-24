import { expect } from "@playwright/test";
import { Given, Then } from "../support/bdd";
import { LoginPage } from "../pages/LoginPage";

Given ('que acesso a plataforma', async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.acessar();
})

Then('vejo o título {string}', async ({ page }, titulo) => {
  await expect(page.getByRole('heading', { name: titulo })).toBeVisible();
});
 
Then('vejo o botão {string}', async ({ page }, nome) => {
  await expect(page.getByRole('button', { name: nome })).toBeVisible();
});
 
 
