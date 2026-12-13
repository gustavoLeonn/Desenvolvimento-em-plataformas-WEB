describe('Guia do litoral cearense', () => {
  const secoes = [
    { rotulo: 'LITORAL LESTE', ancora: '#art1' },
    { rotulo: 'LITORAL OESTE', ancora: '#art2' },
    { rotulo: 'CAPITAL', ancora: '#art3' },
  ];

  beforeEach(() => {
    cy.visit('index.html');
  });

  it('apresenta o guia e as três opções do menu', () => {
    cy.contains('h1', 'PRINCIPAIS PRAIAS PARA SE VISITAR NO CEARÁ').should('be.visible');
    cy.get('nav a').should('have.length', 3);
  });

  for (const { rotulo, ancora } of secoes) {
    it('abre a seção ' + rotulo + ' pelo menu', () => {
      cy.contains('nav a', rotulo).click();
      cy.location('hash').should('eq', ancora);
      cy.get('article' + ancora).within(() => {
        cy.contains('h3', rotulo).should('be.visible');
        cy.get('p').should('have.length.at.least', 1);
      });
    });
  }
});
