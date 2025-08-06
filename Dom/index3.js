//   let container =document.querySelector("#container");
//  container.addEventListener("mouseover",function(){
//     container.style.backgroundColor="red";
//  });
//  container.addEventListener("mouseout",function(){
//     container.style.backgroundColor="pink";
//  });

// let container=document.querySelector("#container");
// window.addEventListener("mousemove",function(dets)
// {
// container.style.top=dets.clientY+"px";
// container.style.left=dets.clientX + "px";
// });


let ul=document.querySelector("ul");
ul.addEventListener("click",function(dets){
dets.target.classList.toggle("design");
});
