describe('Demostore website testing', () => {
  beforeEach(() => {
    cy.visit('https://demostore.website/')
  })

  it('Перехід по всіх сторінках проєкту', () => {
    cy.get('footer a').each($link => {
      const href = $link.prop('href')
      if (href && href.startsWith('https://demostore.website')) {
        cy.log(`Відкриваю сторінку: ${href}`)
        cy.visit(href)
        cy.location('href').should('include', 'demostore.website')
        cy.wait(500)
      }
    })
  })

  it('Реєстрація нового користувача ', () => {
    cy.contains('Sign in', { matchCase: false }).click({ force: true })
    cy.contains('No account? Create one here', { timeout: 10000 }).click({
      force: true
    })

    const random = Math.floor(Math.random() * 100000)
    const email = `student${random}@example.com`
    const password = 'Test1234!'

    cy.get('form#customer-form').within(() => {
      cy.get('input[name="firstname"]').type('Test')
      cy.get('input[name="lastname"]').type('User')
      cy.get('input[name="email"]').type(email)
      cy.get('input[name="password"]').type(password)
      cy.get('input[name="psgdpr"]').check({ force: true })
      cy.get('input[name="customer_privacy"]').check({ force: true })
      cy.get('button[type="submit"]').click({ force: true })
    })

    cy.get('form#customer-form').should('exist')
  })

  it('Додавання товару у кошик', () => {
    cy.contains('Shop', { matchCase: false }).click({ force: true })

    cy.get('.product-miniature', { timeout: 10000 }).should('exist')

    cy.get('.product-miniature').first().click()

    cy.contains('Add to cart', { matchCase: false, timeout: 10000 }).click({
      force: true
    })

    cy.contains('Proceed to checkout', { timeout: 10000 })
      .should('be.visible')
      .click({ force: true })

    cy.url({ timeout: 10000 }).should('match', /(cart|order)/)
  })
})
