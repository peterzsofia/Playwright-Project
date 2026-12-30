//Concatination and Interpolation
var price = 50
var itemName = "Cup"
var messageToPrint = "The price for your " + itemName + " is " + price + " dollars" //concatination
var messageToPrint2 = `Then price for your ${itemName} is ${price} dollars` //interpolation
console.log(messageToPrint)
console.log(messageToPrint2)