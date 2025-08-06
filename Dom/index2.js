let form=document.querySelector("form");
let input=document.querySelectorAll("input");
form.addEventListener("submit",function(dets){
dets.preventDefault();
let cart=document.createElement("div");
cart.classList.add("cart");

let h3=document.createElement("h3");
h3.textContent=input[0].value;
let h4=document.createElement("h3");
h4.textContent=input[1].value;
let p=document.createElement("p")
p.textContent=input[2].value;
let profile=document.createElement("div");
profile.classList.add("profile");
let img=document.createElement("img");
img.setAttribute("src",input[3].value);

let main=document.querySelector("#main");

profile.appendChild(img);
cart.appendChild(profile);
cart.appendChild(h3);
cart.appendChild(h4);
cart.appendChild(p);
main.appendChild(cart);
});
