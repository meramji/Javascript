//when the function is passed in the argument of the another function and called in the function when needed then it is called callback function.

function sayhello (name){
    console.log("hello"+ name);  
}
function greet (callback){
    callback("js");  //now the whole callback is equal to whole function sayhello and then callback is called with argument js.now name is equal to js .
    //whole function is called with argument js and it has console.log answer will be printed automatically without any further need of console.log fo rthe callback.
}
greet(sayhello);  //a function is passed without calling in the function greet.

//example 2
// function sum(a, b) {
//   return a + b;
// }

// function multiply(a, b) {
//   return a * b;
// }

// function calculate(x, y, callback) {
//   return callback(x, y);  //this return to calculate.it is important
// }

// console.log(calculate(4, 5, sum));      
// console.log(calculate(4, 5, multiply)); 
