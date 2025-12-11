import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// 1. Data Initialization
let selectorsData; // Variable to hold the loaded selectors data
const username = `test${Date.now()}`;
const emailAddress = `${username}@maildrop.cc`;

// 2. Load Selectors (Ensure data is available before any step runs)
// Note: This 'before' hook executes BEFORE the scenario starts, making 'selectorsData' available.
before(() => {
    cy.fixture('selectors').then(el => {
        selectorsData = el;
    });
});

// 3. Helper Function for Form Fields
// This function takes a field name (from the Gherkin table) and the corresponding value.
// It maps the Gherkin name to the correct selector from the fixture.
const fillFormField = (fieldName, value, s) => {
    if (!value) return; // Skip if the value is empty
    let selector;
    let isSelect = false;

    // Map Gherkin field name to the selector key from your fixture
    switch (fieldName) {
        case 'First Name':
            selector = s.firstName; break;
        case 'Last Name':
            selector = s.lastName; break;
        case 'Phone Number':
            selector = s.phoneNumber; break;
        case 'Country Code':
            selector = s.countryCode; isSelect = true; break;
        case 'Parent Email':
            selector = s.parentEmail; break;
        case 'Parent Number': 
            selector = s.parentNumber; break; 
        case 'Last Grade CGPA/%':
            selector = s.cgpa; break;
        case 'Current Class/Grade':
            selector = s.currentGrade; isSelect = true; break;
        case 'School Name':
            selector = s.schoolName; break;
        case 'Hobbies':
            selector = s.hobbies; break;
        case 'Residence Country':
            selector = s.residenceCountry; isSelect = true; break;
        case 'City':
            selector = s.city; break;
        case 'Promo Code(Optional)':
            selector = s.promoCode; break;
        default:
            cy.log(`Warning: Unmapped field name - ${fieldName}`);
            return;
    }

    // Use Cypress commands based on element type
    if (isSelect) {
        cy.get(selector, { timeout: 10000 }).select(String(value));
    } else {
        cy.insertText(selector, String(value));
    }
};

// --- BDD Step Definitions ---

// 4. The Missing Step: Handling the Data Table
When(/^I fill the signup form with:$/, (dataTable) => {
    const row = dataTable.rowsHash();
    const s = selectorsData.isMojo;

    // Iterate over each key-value pair in the data table row
    for (const fieldName in row) {
        fillFormField(fieldName.trim(), row[fieldName], s);
    }
});


// --- Existing/Required Steps (Cleaned up to use 'selectorsData') ---

When(/^I click the "([^"]*)" (button|link)$/, (text, elementType) => {
    cy.clickAnyElement(text, elementType);
});

Given(/^I am on the home page$/, () => {
    cy.visit('/');
});

When(/^I insert the email$/, () => {
    // Use the loaded data from the 'before' hook
    cy.insertText(selectorsData.isMojo.useremailFld, emailAddress);
});

When(/^I select the account type$/, () => {
    cy.get("select[name='profession']").select('Personal');
});

When(/^I checked terms$/, () => {

    cy.get('input#term-box').check();
});


Then(/^I insert the OTP$/, () => {
    cy.insertOTP(username); 
});

Then(/^I should be signed in$/, () => {
    cy.verifyEmailLink(username); 
});

When(/^I insert "([^"]*)" in the "([^"]*)"$/, (value, element) => {
    // Used for DOB: When I insert "2000-10-10" in the "input#date"
    cy.insertSomeText(value, element);
});

When(/^I select the country as "([^"]*)"$/, (country) => {
    // Uses the fixed 'nationality' selector from the feature file context
    cy.get(selectorsData.isMojo.nationality).select(country);
});