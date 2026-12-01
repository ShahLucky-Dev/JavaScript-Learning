// let element = document.getElementsByTagName("h1");
// console.log(element);

// let parag = document.getElementsByClassName("para");
// console.log(parag);

// let h1 = document.getElementById("heading");
// console.log(h1);

/*let para = document.getElementById("para");

para.innerText = "welcome to javascript";

let heading = document.getElementById("heading");
let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  heading.textContent = "welcome to js";
});
*/

let btn = document.getElementById("btn");

let message = document.getElementById("message");

btn.addEventListener("click", () => {
  message.innerText = "button was clicked";
});
