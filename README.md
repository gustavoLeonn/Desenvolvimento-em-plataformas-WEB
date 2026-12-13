# Litoral Cearense — testes de navegação com Cypress

Página estática de um trabalho acadêmico sobre desenvolvimento Web. A suíte executa a página em um navegador, verifica a apresentação do guia e percorre os links para Litoral Leste, Litoral Oeste e Capital.

## Executar

Na raiz do repositório, com Node.js 22 ou 24:

```sh
npm ci
npm test
```

O Cypress serve o HTML localmente durante os testes. O cenário de cada região verifica o fragmento da URL, o título da seção de destino e a presença de conteúdo.

Os quatro cenários estão em [cypress/e2e/navegacao.cy.js](cypress/e2e/navegacao.cy.js).

O [workflow do GitHub Actions](.github/workflows/cypress.yml) executa a mesma suíte a cada push e pull request.
