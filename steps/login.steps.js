import { expect } from "@playwright/test";
import { Given, When, Then } from "../support/bdd";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
 
When('faço login com o meu usuário do arquivo .env', async ({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.fazerLogin(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
});
 
Then('vejo a página inicial da plataforma', async ({page}) => {
    const homePage = new HomePage(page)
    await expect(homePage.titulo).toBeVisible();
});
 
When('faço login com o e-mail {string} e a senha {string}', async ({page}, email, senha) => {
    const loginPage = new LoginPage(page);
    await loginPage.fazerLogin(email, senha);
});