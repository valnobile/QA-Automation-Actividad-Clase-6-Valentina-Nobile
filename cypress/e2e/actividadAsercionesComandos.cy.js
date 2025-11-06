describe('Formulario de Registro', () => {
    beforeEach(() => {
      cy.visit('https://ticketazo.com.ar/auth/registerUser') 
    })
  
    //Ejercicio 1
    it('Ej. 1 - Registrar usuario con todos los campos', () => {
  
      cy.log('Ingresando nombres, apellidos, celular y dni')
      cy.completar_datos_personales('Bob', 'Patiño', '3512506001', '39001002')
      cy.log('Seleccionar provincia y localidad')
      cy.completar_datos_ubicacion('Córdoba', 'Jesús María')
      cy.log('Ingresando fecha de nacimiento')
      cy.completar_datos_fechas_nacimiento('25', '11', '1990')
      cy.log('Ingresando mail y password')
      cy.completar_email_password('bobpatino@test.com', 'Pass123#')
      cy.log('Enviar formulario')
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      //Ejercicio 4 
      cy.log('Ejercicio 4 - Validar redirección')
      cy.url().should('eq', 'https://ticketazo.com.ar/auth/login') 
      cy.wait(2000)  
    })
  
    //Ejercicio 2
    it('Ej. 2 - Registrar usuario con email ya registrado', () => {
  
      cy.log('Ingresando nombres, apellidos, celular y dni')
      cy.completar_datos_personales('Vale', 'Valentina', '3512001003', '40200100')
      cy.log('Seleccionar provincia y localidad')
      cy.completar_datos_ubicacion('Córdoba', 'Córdoba')
      cy.log('Ingresando fecha de nacimiento')
      cy.completar_datos_fechas_nacimiento('25', '01', '2001')
      cy.log('Ingresando mail y password')
      cy.completar_email_password('valen@test.com', 'Otr@Passw0rd123')
      cy.log('Enviar formulario')
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-cy="error-message"]').should('contain', 'Ya existe un usuario registrado con ese correo electrónico')
    })
  
    //Ejercicio 3
    it('Ej. 3 - Registrar usuario con DNI ya registrado', () => {
  
      cy.log('Ingresando nombres, apellidos, celular y dni')
      cy.completar_datos_personales('Marge', 'Simpson', '3513001003', '43001002')
      cy.log('Seleccionar provincia y localidad')
      cy.completar_datos_ubicacion('Córdoba', 'Alta Gracia')
      cy.log('Ingresando fecha de nacimiento')
      cy.completar_datos_fechas_nacimiento('05', '12', '2001')
      cy.log('Ingresando mail y password')
      cy.completar_email_password('margesimpson@gmail.com', 'Otr@Passw0rd123')
      cy.log('Enviar formulario')
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-cy="error-message"]').should('contain', 'Ya existe un usuario registrado con ese DNI')
    })
  
    //Ejercicio 5
    it('Ej. 5 - Validar requisitos de contraseña', () => {
  
      cy.log('Ingresando nombres, apellidos, celular y dni')
      cy.completar_datos_personales('Bart', 'Simpson', '3515002001', '40500100')
      cy.log('Seleccionar provincia y localidad')
      cy.completar_datos_ubicacion('Córdoba', 'La Calera')
      cy.log('Ingresando fecha de nacimiento')
      cy.completar_datos_fechas_nacimiento('09', '08', '1997')
      
      cy.log('Ingresando mail y password con menos de 8 caracteres')
      cy.completar_email_password('bartjsimpson@test.com', 'pass')
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-cy="error-message"]').should('contain', 'La contraseña debe tener al menos 6 caracteres')
      
      cy.log('Ingresando mail y password que no cumple los requisitos')
      cy.completar_email_password('bartjsimpson@test.com', 'Rosita123')
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-cy="error-message"]').should('contain', 'La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos.')
    })
  })
  