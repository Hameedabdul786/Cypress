/// <reference types="cypress" />

import jsondata from "./../fixtures/example.json"

import Search from "../pages/search";

Cypress.on('uncaught:exception', (err, runnable) => {
  return false; // Prevents Cypress from failing on cross-origin script errors
});

describe("Testing for demo", ()=>{

    it("Testing purpose", ()=>{

        const search = new Search();
        cy.log(jsondata.name)

        search.navigateToUrl("https://www.amazon.com");
        search.verifyTheDashBoardPage()
        search.SearchTheProduct("wireless Mouse");
        search.verifyTheSearchInputField("wireless Mouse")
        search.verifySearchResultpage();
        search.getTheProductName().as('name');
        search.getProductPrice().as('price');
        search.clickOnFirstResult();

        cy.get('@name').then((text)=>{
            search.verifyTheSpanElementText(text);
        });
        cy.wait(5000);
        cy.pause();
        cy.get('@price').then((text)=>{
            search.verifyTheSpanElementText(text);
        });
        search.clickOnAddToCartBtn()
        search.verifyTheAddedToCartText();
        cy.go('back');
        search.clickOnAddToCartBtn()
        // search.clickOnGoTOCart();
        // search.clickOnPlusButton();
        // search.verifyTheSpanElementText("Subtotal (2 items):");
        cy.get('@price').then((text)=>{
            let price = text.split('$')[1];

            search.verifyTheSpanElementText("$"+price*2);
        });
        search.verifyTheProceedToCheckOutText(`Proceed to checkout
                    (2 items)`)
        
    })

    it.only("Alerts", ()=>{
        cy.visit("https://demoqa.com/alerts");

        cy.on('window:confirm', (str)=>{
            cy.log(str)

            return true;
        })

        // cy.get('[id="alertButton"]').check();

        cy.origin("https://www.programiz.com", () => {
            cy.visit("/javascript/online-compiler/");
            cy.log("Hameed ")        
    });

    cy.go('back');
    });

    
})


