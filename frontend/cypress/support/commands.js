Cypress.Commands.add("signUp", (user) => {
  cy.visit("/signup");
  cy.get("#firstname").clear().type(user.firstname);
  cy.get("#lastname").clear().type(user.lastname);
  cy.get("#email").clear().type(user.email);
  cy.get("#password").clear().type(user.password);
  cy.get("#confirmPassword").clear().type(user.password);
  cy.contains("button", "Create account").click();
  cy.location("pathname").should("eq", "/admin");
  cy.contains("h1", "Content dashboard").should("be.visible");
});

Cypress.Commands.add("signIn", (email, password) => {
  cy.visit("/signin");
  cy.get("#email").clear().type(email);
  cy.get("#password").clear().type(password);
  cy.contains("button", "Sign in").click();
  cy.location("pathname").should("eq", "/admin");
  cy.contains("h1", "Content dashboard").should("be.visible");
});

Cypress.Commands.add("signOut", () => {
  cy.get('button[aria-label="Sign out"]').click();
  cy.location("pathname").should("be.oneOf", ["/", "/signin"]);
  cy.get('#primary-nav a[href="/admin"]').should("not.exist");
  cy.get('#primary-nav a[href="/signin"]').should("exist");
});

Cypress.Commands.add("createProject", (project) => {
  cy.visit("/admin/projects/new");
  cy.get("#title").clear().type(project.title);
  cy.get("#description").clear().type(project.description);
  cy.get("#completion").type(project.completion);
  cy.get("#image").selectFile("cypress/fixtures/bank.svg");
  cy.contains("button", "Save project").click();
  cy.location("pathname").should("eq", "/admin/projects");
  cy.contains("td", project.title).should("be.visible");
});

Cypress.Commands.add("deleteProject", (title) => {
  cy.contains("tr", title).within(() => {
    cy.contains("button", "Delete").click();
  });
  cy.get(".admin-dialog").within(() => {
    cy.contains("button", "Delete").click();
  });
  cy.contains("td", title).should("not.exist");
});
