import { makeUser } from "../support/helpers.js";

describe("Sign in", () => {
  it("signs an existing user back in after signing out", () => {
    const user = makeUser();

    cy.signUp(user);
    cy.signOut();
    cy.signIn(user.email, user.password);

    cy.contains("h1", "Content dashboard").should("be.visible");
    cy.get('button[aria-label="Sign out"]').should("be.visible");
  });

  it("shows an error for invalid credentials", () => {
    cy.visit("/signin");
    cy.get("#email").clear().type("missing.user@example.com");
    cy.get("#password").clear().type("wrong-password");
    cy.contains("button", "Sign in").click();

    cy.location("pathname").should("eq", "/signin");
    cy.get('[role="alert"]').should("be.visible");
  });
});
