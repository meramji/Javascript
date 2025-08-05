
// var is added  in window
// it is function scoped
// it can be declared again also.

 var x =1;
 {
    var x = 2 ; // because it is function scoped it is redeclred and reassigned CSSMathValue.
 }
 console.log(x);