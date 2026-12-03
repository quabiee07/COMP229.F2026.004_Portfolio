import { makeUser } from "../support/helpers.js";

describe("Sign out", () => {
  it("signs the user out and protects the admin area", () => {
    const user = makeUser();

    cy.signUp(user);
    cy.contains("h1", "Content dashboard").should("be.visible");
    cy.get('#primary-nav a[href="/admin"]').should("exist");

    cy.signOut();

    cy.visit("/admin");
    cy.location("pathname").should("eq", "/signin");
  });
});
