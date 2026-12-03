function uniqueId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function makeUser(overrides = {}) {
  return {
    firstname: "Joseph",
    lastname: "Mena",
    email: `cypress.${uniqueId()}@example.com`,
    password: "password123",
    ...overrides,
  };
}

export function makeProject(overrides = {}) {
  const id = uniqueId();
  return {
    title: `Cypress Project ${id}`,
    description: `Automated test project created by Cypress (${id}).`,
    completion: "2026-12-17",
    ...overrides,
  };
}
