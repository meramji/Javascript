let form=document.querySelector("form");
let nm= document.querySelector("#name");
let hide=document.querySelector("#hide");
form.addEventListener("submit",function(dets)
{
    dets.preventDefault();
    if(nm.value.length<=4){
        hide.style.display="initial";
    }
    else{
        hide.style.display="none";
    }
});
