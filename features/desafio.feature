# language: pt
@desafio
Funcionalidade: Banco QA - Depósito
  Como aluno da academia
  Quero depositar saldo no Banco QA pela tela e pela API
  Para validar o fluxo de depósito

  Cenário: Depositar saldo pela tela
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    Quando abro o Banco QA
    E deposito 100 no Banco QA
    Então vejo a mensagem "Saldo adicionado com sucesso."

  Cenário: Depositar saldo pela API
    Dado que faço login pela API com o usuário do arquivo .env
    Quando deposito 100 pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."
