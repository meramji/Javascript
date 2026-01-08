const inputbox = document.querySelector("#inputbox");
const listcontainer = document.querySelector("#listcontainer");

const button = document.querySelector("#button");
button.addEventListener("click", function () {
  if (inputbox.value === "") {
    // inputbox.placeholder="write something in it";
    alert("write something in it");
  } else {
    const li = document.createElement("li");
    li.innerHTML = inputbox.value;
    listcontainer.appendChild(li);
    let span=document.createElement("span");
    span.innerHTML="\u00d7";
    li.appendChild(span);
  }
  inputbox.value = "";
  savedata();
});
listcontainer.addEventListener("click",function(dets){
    if(dets.target.tagName==="LI"){
        dets.target.classList.toggle("checked");
        savedata();
    }
    else if(dets.target.tagName==="SPAN"){
        dets.target.parentElement.remove();
        savedata();
    }
});
function savedata(){
    localStorage.setItem("data",listcontainer.innerHTML);  //innerHTMl saves all data of ul
}
function showdata(){
    listcontainer.innerHTML=localStorage.getItem("data");
}
showdata();