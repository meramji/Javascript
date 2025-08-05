//loops

  // syntax of for loop  
// for(Declaration;initialization;upatation)
// {
//   //code
// }

// syntax of do do while loop

// let i =1;
// do{
//     console.log(i);
//     i++
// }
// while(i<20)

//syntax of while loop

// let i=1;
// while(i<57){
//     console.log(i);
//     i++;
// }

 // break 


// for(i=0;i<=20;i++)
// {
//   console.log(i);
//   if (i==13) 
//   {
//   break;  breaks only break one loop in which it is written it breakas when i i== 13.ti come out of loop
//   }
// }

  //continue 

//   for(i=0;i<=20;i++){
//   console.log(i);
//   if (i==13) 
//   {
//   console.log(i);
//   continue;
//   }
// }
// it skips the condition for which it is written and move on next iteration.

// program to print from 10 to 1 using while loop
// let i=10;
// while(i>=1){
//   console.log(i);
//   i--;
// }

//program to print  even number from 1 to 10 ,
// for( leti=1; i<=20;i++)
// {
//   if (i%2==0){
//     console.log(i);
//   } 
// }

//print odd number from 1 to  15 using a while loop
// let i=1;
// while(i<16){
//   if(i%2===1){
//     console.log(i);
//   }
//   i++;
// }

// To print multiplication table of 5 .

// for(i=1;i<11;i++){
//   console.log(5*i);
// }

//program for sum of  printing 1 to 100 using loop.
// let sum =0;
// for(let i=1;i<=100;i++){
//   sum=sum+i;
// }
// console.log(sum);

//program all number between 1 to 50 that are divisible of 3.

// for(i=1;i<=50;i++){
//   if(i%3==0){
//     console.log(i);
//   }
// }

//ask the user for a number and print each number from 1 to that number is even or odd.\

// let val = prompt("Enter the number");
// for( let i=1;i<=val;i++)
//   {
//   if (i%2===0){
//     console.log( `${i}  is a even number`);
//   }
//   else{
//     console.log(`${i}  is a odd number `);
//   }
// }

//print how many numbers from 1 to 100 are divisible by both 3 or 5.
//  let count=0;
//  for (let i=1;i<=100;i++)
//  {
//   if(i%3===0 && i%5===0)
//   {
//     // console.log("it is divisible by 3 and 5");
//    count++;
//    console.log(count);
//   }
//  }

//write a program to print 1 to 100 and stops immediately when 7 divisible Comment.

// for(let i=1;i<=100;i++){
  
//   if (i%7==0){
//   break;
//   }
//    console.log(i);
// }

//write a program to print 1 to 20 and skip number divisible by 3.
// for( let i=1;i<=20;i++)
// {
//   if(i%3===0){
//    continue;
//   }
//   console.log(i);
// }


//write a program 1 to 100 and it stops after 5 odd number.

// let count =0;
// for(i=1;i<=100;i++){
//   if(i%2===1)
//   {
//     console.log(i);
//     count++;
//   }
//   if(count===5){
//     break;
//   }
// }

