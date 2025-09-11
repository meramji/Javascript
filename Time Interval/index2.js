let progress=document.querySelector(".progress");
let percent=document.querySelector(".percent");
let h2=document.querySelector("h2");
count=0;
let timeinterval=setInterval(function(){
  count++;
  if(count<=100){
    progress.style.width=`${count}%`;
    percent.textContent=`${count}%`;
  }
  else{
  clearInterval(timeinterval);
  h2.textContent="downloaded";
  }
},30);
