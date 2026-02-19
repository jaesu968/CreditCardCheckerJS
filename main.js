// All valid credit card numbers
const valid1 = [4, 5, 3, 9, 6, 7, 7, 9, 0, 8, 0, 1, 6, 8, 0, 8]
const valid2 = [5, 5, 3, 5, 7, 6, 6, 7, 6, 8, 7, 5, 1, 4, 3, 9]
const valid3 = [3, 7, 1, 6, 1, 2, 0, 1, 9, 9, 8, 5, 2, 3, 6]
const valid4 = [6, 0, 1, 1, 1, 4, 4, 3, 4, 0, 6, 8, 2, 9, 0, 5]
const valid5 = [4, 5, 3, 9, 4, 0, 4, 9, 6, 7, 8, 6, 9, 6, 6, 6]

// All invalid credit card numbers
const invalid1 = [4, 5, 3, 2, 7, 7, 8, 7, 7, 1, 0, 9, 1, 7, 9, 5]
const invalid2 = [5, 7, 9, 5, 5, 9, 3, 3, 9, 2, 1, 3, 4, 6, 4, 3]
const invalid3 = [3, 7, 5, 7, 9, 6, 0, 8, 4, 4, 5, 9, 9, 1, 4]
const invalid4 = [6, 0, 1, 1, 1, 2, 7, 9, 6, 1, 7, 7, 7, 9, 3, 5]
const invalid5 = [5, 3, 8, 2, 0, 1, 9, 7, 7, 2, 8, 8, 3, 8, 5, 4]

// Can be either valid or invalid
const mystery1 = [3, 4, 4, 8, 0, 1, 9, 6, 8, 3, 0, 5, 4, 1, 4]
const mystery2 = [5, 4, 6, 6, 1, 0, 0, 8, 6, 1, 6, 2, 0, 2, 3, 9]
const mystery3 = [6, 0, 1, 1, 3, 7, 7, 0, 2, 0, 9, 6, 2, 6, 5, 6, 2, 0, 3]
const mystery4 = [4, 9, 2, 9, 8, 7, 7, 1, 6, 9, 2, 1, 7, 0, 9, 3]
const mystery5 = [4, 9, 1, 3, 5, 4, 0, 4, 6, 3, 0, 7, 2, 5, 2, 3]

// An array of all the arrays above
const batch = [valid1, valid2, valid3, valid4, valid5, invalid1, invalid2, invalid3, invalid4, invalid5, mystery1, mystery2, mystery3, mystery4, mystery5]


// Add your functions below:
// a function  to validate credit card numbers 
// return true if the numbers are valid and false if they are not valid
const validateCred = (array) => {
// create a variable to hold the sum of the digits 
    let sum = 0;
    // iterate through the array starting at the last digit (aka the check digit)
    // and moving towards the first digit (going right to left)
    for(let i = array.length - 1; i >= 0; i--){
        // Note: don't do anything to the check digit (the last digit)
        // every other digit is doubled and if result is greater than 9, subtract 9 
        if((array.length - 1 - i) % 2 === 1){
            let double = array[i] * 2; 
            if(double > 9){
                double -= 9;
            }
            sum += double;
        } else {
            sum += array[i];
        }
    }
    // then it should be summed up 
    // now check if the sum modulo 10 is equal to 0, if it is, then the number is valid otherwise invalid
    return sum % 10 === 0; 
}
// a function to find invalid credit card numbers in a batch of numbers 
// takes a nested array of credit card numbers as an argument 
// and checked for invalid numbers and returns an array of invalid numbers
const findInvalidCards = (nestedArray) => {
    // an array to hold the invalid numbers
    let invalidCards = []; 
    // iterate through the nested array and check each number for validity using the validateCred function
    for(let i = 0; i < nestedArray.length; i++){
        if(!validateCred(nestedArray[i])){
            invalidCards.push(nestedArray[i]);
        }
    }
    return invalidCards;
}
// a function to identify the compannies that have issued invalid credit card numbers
// takes an arary of invalid numbers as an argument and returns an array of companies that have issued those numbers
const idInvalidCardCompanies = (invalidCards) => {
    // an array to hold the companies that have issued invalid numbers
    let companies = []; 
    // iterate through the array of invalid numbers and check the first digit to determine the company
    // if the first digit is 3, the company is Amex (American Express)
    // if the first digit is 4, the company is Visa
    // if the first digit is 5, the company is Mastercard
    // if the first digit is 6, the company is Discover
    // only adds the company to the array if it is not already in the array
    for(let i = 0; i < invalidCards.length; i++){
        switch(invalidCards[i][0]){
            case 3: 
                if(!companies.includes('Amex (American Express)')){
                    companies.push('Amex (American Express)');
                }
                break;
            case 4: 
                if(!companies.includes('Visa')){
                    companies.push('Visa');
                }
                break;
            case 5: 
                if(!companies.includes('Mastercard')){
                    companies.push('Mastercard');
                }
                break;
            case 6: 
                if(!companies.includes('Discover')){
                    companies.push('Discover');
                }
                break;
            default: 
                console.log('Company not found');
        }
    }
    return companies; 
}

// test the functions
console.log(validateCred(valid1)); // should return true 
console.log(validateCred(invalid1)); // should return false
console.log(validateCred(mystery1)); // should return true or false depending on the number
console.log(findInvalidCards(batch)); // should return an array of invalid numbers
console.log(idInvalidCardCompanies(findInvalidCards(batch))); // should return an array of companies that have issued invalid numbers








