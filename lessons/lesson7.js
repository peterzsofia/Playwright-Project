//Loops

//for loop (for i loop)
console.log('Hello World!')

for(let i=0; i<5; i++){
    console.log('Hello World!')
}

//for of loop
var cars = ["Volvo","Toyota","Tesla"]
for(let car of cars){
    console.log(car)
    if(car == "Toyota"){
        break
    }
}

//ES6 snyntax for each loop
cars.forEach(car =>{
    console.log(car)
})