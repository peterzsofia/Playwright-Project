//Declarative Function
helloOne()
function helloOne(){
    console.log('Hello One!')
}
//helloOne()

//Anonymus function
var helloTwo = function(){
    console.log('Hello Two!')
}
helloTwo()

//ES6 syntax or arrow function
var helloThree = () => {
    console.log('Hello Three!')
}
helloThree()

//Function with arguments
function printName(name, lastName){
    console.log(name + ' ' + lastName)
}
printName('Mike', 'Smith')

//Function with return
function multiplyByTwo(number){
    var result = number * 2
    return result
}
var myResult = multiplyByTwo(5)
console.log(myResult)

//import function
import { printAge } from '../helpers/printHelper.js'
printAge(5)

//import everything
import * as helper from '../helpers/printHelper.js'
helper.printAge(9)