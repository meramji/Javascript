function getdata(dataid){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("data",dataid);
            resolve(200);
        }, 2000);
    })
}
async function getallthedata(){
    await getdata(1);
    await getdata(2);
    await getdata(3);
}
getallthedata();

// function fetchData() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Data fetched");
//       resolve("Success");
//     }, 1000);
//   });
// }

// async function main() {
//   const result = await fetchData();
//   console.log("Result:", result);
// }

// main();

