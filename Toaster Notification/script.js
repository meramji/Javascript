function toastcreator(config) { //config remember its value beacause it is in a closure.
  return function (str) {
    let div = document.createElement("div");
    div.textContent = str;
    div.classList.add("toast");
    let position = document.querySelector(".parent");
    position.appendChild(div);
    setTimeout(() => {
      div.remove();
    }, config.duration*1000);
  };
}
let toaster =toastcreator({    // config is a JavaScript object used to store settings or options you pass into a function.
  positionX: "right",
  positionY: "top",
  theme: "dark",
  duration: 3,
});
toaster("completed");
setTimeout(()=>{
  toaster("hello how are you");
}, 2000);