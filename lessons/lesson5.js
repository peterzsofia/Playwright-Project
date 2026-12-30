// Logical "AND" operator
console.log(true && true) // all values have to be TRUE for expression to be TRUE

// Logical "OR"
console.log(false || false) // any value should be TRUE for the expression to be TRUE

var ageISMoreThanEighteen = true
var isUSCitizen = true

var eligibilityForDriverLicense = ageISMoreThanEighteen && isUSCitizen
console.log('This customer is eligible for DL: ' + eligibilityForDriverLicense)

//Logical "NOT"
console.log(!true)
console.log(6 !== 10)
