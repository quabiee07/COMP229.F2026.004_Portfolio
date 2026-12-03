import { makeProject, makeUser } from "../support/helpers.js";

describe("Edit project", () => {
  beforeEach(() => {
    cy.signUp(makeUser());
  });

  it("updates an existing project", () => {
    const project = makeProject();
    const updated = {
      title: `${project.title} Edited`,
      description: "Updated description from the Cypress edit test.",
    };

    cy.createProject(project);

    cy.contains("tr", project.title).within(() => {
      cy.contains("a", "Edit").click();
    });

    cy.location("pathname").should("match", /\/admin\/projects\/.+\/edit$/);
    cy.get("#title").should("have.value", project.title);
    cy.get("#description").should("have.value", project.description);

    cy.get("#title").clear().type(updated.title);
    cy.get("#description").clear().type(updated.description);
    cy.contains("button", "Save project").click();

    cy.location("pathname").should("eq", "/admin/projects");
    cy.contains("tr", updated.title).should("be.visible");

    cy.deleteProject(updated.title);
  });
});
