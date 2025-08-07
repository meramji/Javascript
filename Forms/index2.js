let form=document.querySelector("form");
let email=document.querySelector("#email");
let nm=document.querySelector("#name");
let nameerror=document.querySelector("#nameError");
let emailerror=document.querySelector("#emailError")
form.addEventListener("submit",function(dets){
dets.preventDefault();
let emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
let nameRegex = /^[a-zA-Z\s]{4,}$/;
let emailans=emailRegex.test(email.value);
let nameins=nameRegex.test(nm.value);
if(nameins){
    nameerror.style.display="none";
}
else{
     nameerror.style.display="initial";
}
if(emailans){
    emailerror.style.display="none";
}
else{
    emailerror.style.display="initial";
}
});
