describe('Angular demo workbench', () => {
  it('mounts every preview and shows only its standalone usage files', () => {
    cy.visit('#/local-datasource');
    cy.get('nav a[data-id]').then(links => {
      Array.from(links, link => link.dataset.id).forEach(id => {
        cy.window().then(win => { win.location.hash = '/' + id; });
        cy.get(`.preview demo-${id.toLowerCase()} angular-orgchart .node`, { timeout: 30000 }).should('have.length.at.least', 1);
        cy.readFile(`demo/source/${id}.component.ts`).then(file => {
          cy.get('#source-code').should(el => expect(el.text().replace(/\r\n/g, '\n')).to.equal(file.replace(/\r\n/g, '\n')));
        });
        cy.get('.source-tabs').should('not.contain.text', 'workbench').and('not.contain.text', 'editor.component');
      });
    });
  });

  it('runs the Angular preview alongside the copyable standalone example', () => {
    cy.visit('demo/index.html#pan-zoom');
    cy.get('.preview demo-pan-zoom angular-orgchart .node').first().should('be.visible');
    cy.readFile('demo/source/pan-zoom.component.ts')
      .then(code => cy.get('#source-code').should(el => expect(el.text().replace(/\r\n/g, '\n')).to.equal(code.replace(/\r\n/g, '\n'))));
    cy.contains('label', 'Minimap').find('input').check();
    cy.get('.preview .orgchart-minimap').should('be.visible');
    cy.contains('[role=tab]', 'company.json').click();
    cy.get('.source-path').should('have.text', 'src/app/data/company.json');
    cy.get('#source-code').should('contain', 'Lao Lao');
    cy.get('nav a[data-id="get-related-nodes"]').click();
    cy.get('.preview .node').eq(1).click();
    cy.get('[role=tab][aria-selected=true]').should('contain', 'Relation state');
    cy.get('.inspector pre').should('contain', '"exist": true');
    cy.go('back');
    cy.get('#source-code').should('contain', 'class DemoPanZoom');
  });

  it('updates the live inspector after an edit and rejects invalid JSON without losing the chart', () => {
    cy.visit('#/edit-chart');
    cy.get('.preview .node').first().click();
    cy.get('input[aria-label="New node name"]').clear().type('Cycling');
    cy.contains('button', 'Add child').click();
    cy.contains('[role=tab]', 'Flat records').click();
    cy.get('.inspector pre').should('contain', 'Cycling');
    cy.contains('[role=tab]', 'Datasource').click();
    cy.get('textarea').invoke('val', '[{"id":1,"parent_id":1}]').trigger('input');
    cy.contains('button', 'Apply JSON').click();
    cy.get('[role=alert]').should('contain', 'one root');
    cy.get('.preview .title').should('contain', 'Cycling');
    cy.get('textarea').invoke('val', '{"id":"director","name":"Board"}').trigger('input');
    cy.contains('button', 'Apply JSON').click();
    cy.get('.preview .node').should('have.length', 1).and('contain', 'Board');
  });

  it('navigates the directory and reads Angular templates on a narrow screen', () => {
    cy.viewport(390, 844);
    cy.visit('#/minimap');
    cy.get('button.mobile-menu[aria-label="Demos"]').click();
    cy.get('[aria-label="Search demos"]').type('Custom template');
    cy.get('nav a[data-id="custom-template"]').click();
    cy.get('.sidebar').should('not.be.visible');
    cy.get('#source-code').should('contain', '<ng-template').and('contain', '[nodeTemplate]');
    cy.get('.preview .badge').first().should('be.visible');
  });
});
