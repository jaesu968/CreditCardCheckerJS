# CreditCardCheckerJS

## What is this project?
This project checks if credit card numbers are valid using simple JavaScript code. It helps you learn how to work with arrays, functions, and basic validation logic.

## Key Concepts for Beginners

### 1. Arrays
Credit card numbers are stored as arrays of numbers. For example:
```
[4, 5, 3, 9, 6, 7, 7, 9, 0, 8, 0, 1, 6, 8, 0, 8]
```
Each number is a digit from the card.

### 2. Functions
Functions are reusable blocks of code. In this project, functions are used to:
- Check if a card number is valid (`validateCred`)
- Find invalid cards in a group (`findInvalidCards`)
- Identify which company issued an invalid card (`idInvalidCardCompanies`)

### 3. Validation Logic (Luhn Algorithm)
The project uses a simple version of the Luhn algorithm to check if a card number is valid. This involves:
- Doubling every other digit from right to left (except the last digit)
- Subtracting 9 if the result is greater than 9
- Adding all the digits together
- If the total ends in 0, the card is valid

### 4. Company Identification
The first digit of a card number tells you which company issued it:
- 3: Amex (American Express)
- 4: Visa
- 5: Mastercard
- 6: Discover

### 5. Why Learn This?
This project is a great way to practice:
- Working with arrays
- Writing and using functions
- Understanding real-world validation logic
- Using conditionals and loops

---
Feel free to explore the code in `main.js` and try changing the numbers or functions to see what happens!
