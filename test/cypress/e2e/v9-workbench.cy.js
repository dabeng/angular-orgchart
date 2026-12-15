describe('Angular v9 workbench', () => {
  it('switches graph palettes without remounting cards or losing shared-path visibility', () => {
    cy.visit('#/matrix-reporting');
    cy.get('#eng .graph-toggle').click();
    cy.get('#sam').should('not.be.visible');
    cy.get('#lin').should('be.visible');
    cy.get('path[data-from=project][data-to=lin]').as('route').then($route => {
      const { stroke, d } = { stroke: $route.attr('stroke'), d: $route.attr('d') };
      cy.contains('label', 'Theme').find('select').select('blue');
      cy.get('@route').should(el => {
        expect(el[0]).to.equal($route[0]);
        expect(el.attr('d')).to.equal(d);
        expect(el.attr('stroke')).not.to.equal(stroke);
        expect(el.attr('stroke-dasharray')).to.equal('6 4');
      });
    });
    cy.get('#sam').should('not.be.visible');
    cy.get('#project .graph-toggle').click();
    cy.get('#lin').should('not.be.visible');
    cy.contains('[role=tab]', 'Graph').click();
    cy.get('.inspector pre').should('contain', '"edges"');
  });

  it('navigates with one chart tab stop and can toggle the initial branch without a mouse', () => {
    cy.visit('#/keyboard-navigation');
    cy.get('#engineering').focus().should('be.focused');
    cy.press('Enter');
    cy.get('#platform').should('be.visible').and('not.have.class', 'sliding');
    cy.press('ArrowDown');
    cy.focused().should('have.id', 'platform');
    cy.press('ArrowRight');
    cy.focused().should('have.id', 'product');
    cy.press('ArrowUp');
    cy.focused().should('have.id', 'engineering');
    cy.get('.preview .node[tabindex=0]').should('have.length', 1);
    cy.get('.preview .edge[tabindex=0]').should('not.exist');
  });
});
