//promises will always give output .It has three states pending,resolve and reject.
//if we don not give res or rej then promise always will be in pending.
//res will go in then and rej will go in catch.
//if we not give resolve and reject then the try and catch will not be executed.

function asyn(){
    return new Promise((resolve,reject)=>{  
        setTimeout(() => {
            console.log("data");  
            resolve("heloo");  
        },4000);
    })
}
console.log("data is fetching");
let f=asyn();
f.then((res)=>{
    console.log(res);
})   


// function loadData(success) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (success) {
//         resolve(" Data fetched successfully");
//       } else {
//         reject("Something went wrong");
//       }
//     }, 2000);
//   });
// }

// loadData(true)  
//   .then((res) => console.log("Success:", res))
//   .catch((err) => console.log("Error:", err));

