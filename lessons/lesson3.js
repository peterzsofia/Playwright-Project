//Object

var customer = {
    firstName: 'John',
    lastName: 'Smith'
}

console.log(customer)
console.log(customer.lastName)
console.log(customer['lastName']) //bracket notation

customer.firstName = "Mike"
console.log(customer.firstName)

//arrays
var cars = ["Volvo","Toyota","Tesla"]
console.log(cars[0])
cars[1] = "BMW"
console.log(cars[1])