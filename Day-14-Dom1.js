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

/*let btn = document.getElementById("btn");

let message = document.getElementById("message");

btn.addEventListener("click", () => {
  message.innerText = "button was clicked";
});*/

//css

//let message = document.getElementById("message");

// message.style.color = "blue";

// message.style.fontSize = "30px";

// message.style.backgroundColor = "lightgrey";

/*let btn = document.getElementById("btn");

// let heading = document.getElementById("heading");

// btn.addEventListener("click", () => {
//   heading.style.color = "green";
//   heading.style.fontSize = "35px";
//   heading.style.backgroundColor = "yellow";
// });

btn.addEventListener("click", () => {
  message.style.color = "red";
  message.style.fontSize = "25px";
  message.style.fontWeight = "bold";
});*/

/*let btn = document.getElementById("btn");
let heading = document.getElementById("heading");

btn.addEventListener("click", () => {
  heading.classList.add("big");
});

btn.addEventListener("click", () => {
  heading.classList.remove("big");
});

btn.addEventListener("click", () => {
  heading.classList.toggle("big");
});*/

btn.addEventListener("click", () => {
  if (username.value === "") {
    result.innerText = "please enter your name";
  } else {
    result.textContent = username.value;
  }
});

let btn = document.getElementById("btn");
let ul = document.getElementById("list");
let count = 0;

btn.addEventListener("click", () => {
  count++;
  let li = document.createElement("li");

  li.innerText = "item" + count;

  ul.appendChild(li);
});

let message = document.getElementById("message");
btn.addEventListener("click", () => {
  message.remove();
});
