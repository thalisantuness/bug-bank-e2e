import { faker } from '@faker-js/faker';

describe("Criar conta", () => {
  const email = faker.internet.email();
  const name = faker.person.fullName();
  const password = faker.internet.password();

  beforeEach(() => {
    cy.visit("/");
  });

  it("Criar conta com dados dinâmicos", () => {
    cy.contains("Registrar").click();

    cy.xpath("/html/body/div/div/div[2]/div/div[2]/form/div[2]/input").type(
      email,
      { force: true },
    );

    cy.get('input[placeholder="Informe seu Nome"]').type(name, {
      force: true,
    });

    cy.xpath("/html/body/div/div/div[2]/div/div[2]/form/div[4]/div/input").type(
      password,
      { force: true },
    );

    cy.get('input[placeholder="Informe a confirmação da senha"]').type(
      password,
      { force: true },
    );

    cy.get("#toggleAddBalance").click({ force: true });

    cy.get('button[type="submit"]')
      .contains("Cadastrar")
      .click({ force: true });

    cy.contains("foi criada com sucesso").should("be.visible");
  });
});

