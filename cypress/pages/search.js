import jsonData from "./../fixtures/example.json"
class Search{

    spantext =(text, index)=> `(//span[contains(text(),"${text}")])[${index}]`

    navigateToUrl(url){
        cy.visit(url);
    }

    verifyTheDashBoardPage(){
        cy.get('[id="nav-belt"]').should('be.visible');
    }

    SearchTheProduct(val){

        cy.xpath('//div[@class="nav-search-field "]//input').type(`${val}{Enter}`);
    }

    verifyTheSearchInputField(val){
        cy.xpath('//div[@class="nav-search-field "]//input').invoke('val').then((text)=>{
            // var text = $val.val;
            cy.log(text)
            expect(text).eq(val)
        });
    }

    verifySearchResultpage(){
        cy.xpath("//h2[text()='Results']").should('be.visible');
    }

    clickOnFirstResult(){
        cy.xpath('(//h2[contains(@aria-label,"Sponsored Ad")])[1]').click();
    }

    clickOnAddToCartBtn(){
        cy.get('[id="add-to-cart-button"]').click();
    }


    verifyTheAddedToCartText(){
        cy.xpath("//h1[contains(text(),'Added to cart')]").should('be.visible');
    }

    verifyTheSpanElementText(text, index=1){
        cy.xpath(this.spantext(text, index)).should('exist');
    }

    getTheProductName(){
        return cy.xpath('(//h2[contains(@aria-label,"Sponsored Ad")])[1]//span').invoke('text');
    }

    getProductPrice(){
        return cy.xpath('(//span[@class="a-offscreen"])[1]',{timeout:5000}).invoke('text');
    }


    clickOnGoTOCart(){
        cy.xpath("//a[contains(text(),'Go to Cart')]").click();
    }

    clickOnPlusButton(){
        cy.get('[class="a-icon a-icon-small-add"]').click();
    }

    verifyTheProceedToCheckOutText(text){
        cy.get('[data-feature-id="proceed-to-checkout-label"]').should('contain.text', text);
    }

}

export default Search;