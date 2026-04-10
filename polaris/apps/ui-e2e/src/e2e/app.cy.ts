// @polaris/generated — edit with caution
describe('Application', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should display the Polaris title', () => {
    cy.get('h1').should('contain.text', 'Polaris');
  });

  it('should display the subtitle', () => {
    cy.get('p').should('contain.text', 'Production-grade full-stack application template');
  });

  it('should have a valid page title', () => {
    cy.title().should('equal', 'Polaris');
  });
});
