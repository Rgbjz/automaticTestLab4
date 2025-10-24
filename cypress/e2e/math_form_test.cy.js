describe('Math page automation', () => {
  it('Should fill the form and submit', () => {
    cy.visit('http://suninjuly.github.io/math.html')

    cy.get('#input_value')
      .invoke('text')
      .then(xText => {
        const x = parseFloat(xText)

        const result = Math.log(Math.abs(12 * Math.sin(x)))

        cy.get('#answer').type(result.toString())

        cy.get('#robotCheckbox').check()

        cy.get('#robotsRule').check()

        cy.get('button[type="submit"]').click()
      })
  })
})
