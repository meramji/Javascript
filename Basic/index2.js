//in let it cannot be  redeclared and reassigned.
//it is block scoped .


// let a =10;   changed onced declared and initialuize.
// {
//     let a=20;     
//     console.log(("inside ="),a);
// }
// console.log(("outside ="),a);


// in const value cannot be changed.
// BUt it is property can be changed.


// if (true){
//     var a =1;
//     let b=2;
// }
// console.log(a);    // 1
// console.log(b);   //reference error

// primitive data type are string, number, boolean,null,undefined.symbol,bigint//
// reference data type are array, objects,functuon//


//string is written with "".
// null is no value given by User
// undefined is defult value that is not given by user.


// typeof null  object
// typeof NaN  Number
// typeof 12 number


// type coerction (== /===)
// 1 =="1"    //because 1 is number and "1" is string.
// true
// 1==="1"
// false

// "6" +1
// 61   // concatenstion  + can concatenate and add also
// 6+1
// 7

// "6"-1
// 5 

// truty and falsy value

// !!45
// true

// !!null
// false


//  operator
//arthimetic operator,comaparsion,logical,assignment,unary,ternary.

// arthimetic operator = +,-,*,/,%
// assignment operotor
// =
// +=
// -=
// *=
// /=
// %=

// comparsion opearator= ==,=== 

// logical opearator
// && , ||,!

// let isadmin=true;
// let isloggedin=false;
//  if (isadmin|| isloggedin)
//  {
//     console.log("access granted");
//  }
//  else{
//     console.log("access denied");
//  }

// unary operator it is applies on single variable
// +a,-a,a++,++a.  
// a++ = firstly use then increment it means yhe value will be same until another time a appears then it value will be updated value.
// ++a = firstly update then use.all the time updated value will be written


// ternary operator (? :)

// let points=47;
// let status = points>100 ?"gold" :points >50 ? "silver" :"bronze";
// console.log(status);
// instanceof

// a instanceof array
// true

// let b={}
// b instanceof object 
// true
// b  instanceof array
// false
//  instanceof works with reference value not with typeof.
// typeof is mostly  used with primitive value.