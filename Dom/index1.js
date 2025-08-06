 // let h1=document.createElement("h1");
  // h1.innerHTML="hlo coding kaise ho";
  // document.querySelector("body").prepend(h1);
  // let h2=document.createElement("h1");
  // h2.innerHTML="sab achha hai";
  // document.querySelector("body").querySelector("div").prepend(h2);

// let li =document.querySelectorAll("li:nth-child(2n)");
// li.forEach(function(elem){
//   elem.classList.add("highlight");
//  // })
 
//  event listner
// let p= document.querySelector("p");
// p.addEventListener("click",function(){
// //   p.style.color="red";
// });

// let input=document.querySelector("input");
// input.addEventListener("input",function(dets){
// if(dets.data !== null){
//   console.log(dets.data);
// }
// })


// let select= document.querySelector("select");
// let h3=document.querySelector("h3");
// select.addEventListener("change",function(dets){
//   console.log(dets.target.value);
//   h3.textContent=` ${dets.target.value} device selected`;
// });

// let h1=document.querySelector("h1");
// window.addEventListener("keydown",function(dets){
//  if(dets.key===" "){
//   h1.textContent = "spc";
//  }
//  else{
//     h1.textContent =dets.key;
//    }
// });

 let  btn=document.querySelector("#btn");
 let input=document.querySelector("input");
 btn.addEventListener("click",function (){
   input.click();
 });
 input.addEventListener("change",function(dets){
   if(dets.target.files.length>0){
      btn.textContent=dets.target.files[0].name;
   }
   else{
      btn.textContent="file not selected";
   }
 });
