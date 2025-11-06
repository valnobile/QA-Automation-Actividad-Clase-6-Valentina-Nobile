// command para nombre, apellido, telefono y dni  --
Cypress.Commands.add('completar_datos_personales', (nombre, apellido, telefono, dni) => {
    cy.get('[data-cy="input-nombres"]').clear().type(nombre)
    cy.get('[data-cy="input-apellido"]').clear().type(apellido)
    cy.get('[data-cy="input-telefono"]').clear().type(telefono)
    cy.get('[data-cy="input-dni"]').clear().type(dni)
})

//command para provincia y localidad
Cypress.Commands.add('completar_datos_ubicacion', (provincia, localidad) => {
    cy.get('[data-cy="select-provincia"]').clear().type(provincia)
    cy.get('ul > li > span').contains(provincia).click()
    cy.get('[data-cy="select-localidad"]').clear().type(localidad)
    cy.get('ul > li > span').contains(localidad).click()
})

//command para fecha de nacimiento
Cypress.Commands.add('completar_datos_fechas_nacimiento', (dia, mes, anio) => {
    cy.get('[data-cy="input-fecha-nacimiento"] [data-type="day"]').clear().type(dia)
    cy.get('[data-cy="input-fecha-nacimiento"] [data-type="month"]').clear().type(mes)
    cy.get('[data-cy="input-fecha-nacimiento"] [data-type="year"]').clear().type(anio)
})

//command para email y password
Cypress.Commands.add('completar_email_password', (email, password) => {
    cy.get('[data-cy="input-email"]').clear().type(email)
    cy.get('[data-cy="input-confirmar-email"]').clear().type(email)
    cy.get('[data-cy="input-password"]').clear().type(password)
    cy.get('[data-cy="input-repetir-password"]').clear().type(password)
})