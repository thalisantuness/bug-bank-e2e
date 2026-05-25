import { faker } from '@faker-js/faker';

describe("Login", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Tentativa de login com credenciais inválidas", () => {
    cy.xpath("/html/body/div/div/div[2]/div/div[1]/form/div[1]/input").type(
      faker.internet.email(),
      { force: true },
    );

    cy.xpath("/html/body/div/div/div[2]/div/div[1]/form/div[2]/div/input").type(
      "Cardial2024@",
      { force: true },
    );

    cy.contains("Acessar").click({ force: true });

    cy.contains("Tente novamente ou verifique suas informações!").should(
      "be.visible",
    );
  });
});

