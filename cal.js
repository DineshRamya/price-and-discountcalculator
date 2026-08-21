// Step 1: Declare input variables using core fundamentals
var productname = "shoes" ;
var totalshoes=20;
let originalPrice = 150.00; // Simulated user input (Number)
let discountPercent = 20;    // Simulated user input (Percentage)
let taxRate = 10;
 let discountAmount;
 let taxAmount;
 let finalamount;
var stockStatus="'in_stock', 'limited',  'out_of_stock' "
// Step 2: Write a validation and calculation function
function calculateDiscountedPrice(price, discount) {
    // Edge case handling using conditional statements
    if (price < 0 || discount < 0 || discount > 100) {
        return "Invalid input data.";
    }
    
     discountAmount = price * (discount / 100);
    return discountAmount;
}
    
   
    function calculateTax(price, taxRate) {
    // Edge case handling using conditional statements
    
     taxAmount = price * (taxRate / 100);
    return taxAmount;
    }
    
   function calculateFinalPrice(price, discount, taxRate)
    {
         finalamount= price- discount + taxRate;
        return finalamount;
    }

    function isfreeshipping(finalprice)
    {
        if(finalprice>=500)
        {
            console.log("free shipping avaliable");
        }
        else{
            console.log("shipping cost is $49");
        }

    }
    function getStockmessage(totalshoes)
    {
        if(totalshoes>=15)
            console.log("stock avaliable")
        else if(totalshoes<=5)
            console.log("Limited stock avaliable");
        else
            console.log("stockout");
    }
calculateDiscountedPrice(originalPrice, discountPercent);
calculateTax(originalPrice,taxRate);
calculateFinalPrice(originalPrice,discountAmount,taxAmount);

console.log("productname : " , productname);
console.log("original price : ", originalPrice);
console.log("discountAmount : ", discountAmount);
console.log(" taxAmount : ", taxAmount);
console.log("finalamount:", finalamount);
isfreeshipping(finalamount);
getStockmessage(totalshoes);



