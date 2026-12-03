import { makeUser } from "../support/helpers.js";

describe("Sign up", () => {
  it("creates a new account and opens the admin dashboard", () => {
    const user = makeUser();

    cy.visit("/signup");
    cy.get("#firstname").clear().type(user.firstname);
    cy.get("#lastname").clear().type(user.lastname);
    cy.get("#email").clear().type(user.email);
    cy.get("#password").clear().type(user.password);
    cy.get("#confirmPassword").clear().type(user.password);
    cy.contains("button", "Create account").click();

    cy.location("pathname").should("eq", "/admin");
    cy.contains("h1", "Content dashboard").should("be.visible");
    cy.contains(user.firstname).should("exist");
    cy.get('button[aria-label="Sign out"]').should("be.visible");
  });
});
