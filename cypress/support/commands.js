// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
import { fakerEN_NG as faker } from "@faker-js/faker"

const base_url = 'https://api.maildrop.cc/graphql'
let data
const username = `test${faker.string.uuid()}`
const emailAddress = `${username}@maildrop.cc`


before(() => {
    cy.fixture('selectors').then(ele => {
        data = ele
    })
})

Cypress.Commands.add('clickElement', (element) => {
    // Revert to simpler, more standard click logic.
    // .contains() and :contains() often return a single element.
    cy.get(element)
      .should('exist')
      .and('be.visible')
      .click() // No .first(), no .filter() necessary if selector is unique
});

Cypress.Commands.add('clickAnyElement', (text, elementType) => {
    switch (elementType){
        case 'link':
            cy.get('a').contains(text).should('exist').click({force:true})
            break
        case 'button':
            cy.get('button').contains(text).should('exist').click({force:true})
    }
})

Cypress.Commands.add('selectCountry', ()=>{
    cy.get('select[name="country_id"]').select('Nigeria')
})

Cypress.Commands.add('insertText', (textFld, text) => {
    cy.get(textFld).should('exist').and('be.visible').type(text)
})

Cypress.Commands.add('insertSomeText', (text, textFld) => {
    cy.get(textFld).should('exist').and('be.visible').type(text, {force: true})
})

Cypress.Commands.add('insertOTP', (username) => {

    cy.wait(20000)
    cy.request({
        method: 'POST',
        url: base_url,
        headers: {
            "Content-Type": "application/json"
        },
        body: {
            query: `query Example { inbox(mailbox:"${username}") { id headerfrom subject date} }`,
            variables: {}
        }
    }).then(resp => {
        const inboxID = resp.body.data.inbox[0].id

        return cy.request({
            method: 'POST',
            url: base_url,
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                query: `query Example {
  message(mailbox:"${username}", id:"${inboxID}") {html}
}`,
                variables: {}
            }
        }).then(resp => {
            const messageBody = resp.body.data.message.html
            const parse = new DOMParser()
            const doc = parse.parseFromString(messageBody, 'text/html')
            const code = doc.querySelector('tbody>tr:nth-of-type(3) span').textContent
            cy.insertText(data.isMojo.otpFld, code)
            cy.clickElement(data.isMojo.verifyBtn)
        })
    })
})

Cypress.Commands.add('verifyEmailLink', (username) => {

    cy.wait(20000)
    cy.request({
        method: 'POST',
        url: base_url,
        headers: {
            "Content-Type": "application/json"
        },
        body: {
            query: `query Example { inbox(mailbox:"${username}") { id headerfrom subject date} }`,
            variables: {}
        }
    }).then(resp => {
        const inboxID = resp.body.data.inbox[0].id

        return cy.request({
            method: 'POST',
            url: base_url,
            headers: {
                "Content-Type": "application/json"
            },
            body: {
                query: `query Example {
  message(mailbox:"${username}", id:"${inboxID}") {html}
}`,
                variables: {}
            }
        }).then(resp => {
            const messageBody = resp.body.data.message.html
            const parse = new DOMParser()
            const doc = parse.parseFromString(messageBody, 'text/html')
            const code = doc.querySelector('a[href="https://qabrains.com"]').href
            cy.visit(code)
        })
    })
})