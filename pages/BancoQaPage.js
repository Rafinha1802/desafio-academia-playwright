export class BancoQaPage {
  constructor(page) {
    this.page = page;
    this.botaoAcessar = page.getByTestId('module-btn-banking');
    this.campoValorDeposito = page.getByLabel('Valor do depósito');
    this.botaoAdicionarSaldo = page.getByRole('button', { name: 'Adicionar saldo' });
  }

  async abrir() {
    await this.botaoAcessar.click();
  }

  async depositar(valor) {
    await this.campoValorDeposito.fill(String(valor));
    await this.botaoAdicionarSaldo.click();
  }
}
