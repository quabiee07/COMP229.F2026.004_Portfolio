import { makeProject, makeUser } from "../support/helpers.js";

describe("Add project", () => {
  beforeEach(() => {
    cy.signUp(makeUser());
  });

  it("adds a new project from the admin dashboard", () => {
    const project = makeProject();

    cy.visit("/admin/projects");
    cy.contains("a", "Add project").click();
    cy.location("pathname").should("eq", "/admin/projects/new");

    cy.get("#title").clear().type(project.title);
    cy.get("#description").clear().type(project.description);
    cy.get("#completion").type(project.completion);
    cy.get("#image").selectFile("cypress/fixtures/bank.svg");

    cy.get(".admin-image-preview img").should("be.visible");
    cy.contains("button", "Save project").click();

    cy.location("pathname").should("eq", "/admin/projects");
    cy.contains("tr", project.title)
      .should("contain", "Image uploaded")
      .and("contain", "2026-12-17");

    cy.deleteProject(project.title);
  });
});
