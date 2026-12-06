// const url = "https://pokeapi.co/api/v2/pokemon";
// let ans = document.querySelector(".text");
// let btn = document.getElementById("btn");

// const { createElement } = require("react");

// const getdata = async () => {
//   console.log("getting data");
//   let response = await fetch(url);
//   console.log(response);

//   let pokemon = await response.json();
//   ans.innerText = pokemon.results[0].name;
// };

// btn.addEventListener("click", getdata);

/*let list = document.getElementById("list");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())

  .then((data) => {
    data.forEach((user) => {
      let li = document.createElement("li");
      li.innerText = user.name;
      list.appendChild(li);
    });
  });*/

/*let btn = document.getElementById("btn");
let userDiv = document.getElementById("user");

async function getUser() {
  let response = await fetch("https://jsonplaceholder.typicode.com/users");
  let data = await response.json();
  data.forEach((user) => {
    let list = document.createElement("p");
    list.innerText = user.name;
    userDiv.appendChild(list);
  });
  console.log(data);
}
btn.addEventListener("click", () => {
  getUser();
});*/

/*async function getData() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await response.json();
    if (!response.ok) {
      throw new Error("Api failed");
    }
    console.log(data);
  } catch (error) {
    console.log("something went wrong");
  }
}

getData();*/
// wrong code..................................................
/*let btn = document.getElementById("btn");
let userDiv = document.getElementById("user");
let para = document.createElement("p");
async function getUser() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Api failed");
    }
    let data = await response.json();
  } catch (error) {
    console.log(error.message);
  }
}
btn.addEventListener("click", () => {
  userDiv.innerText = "Loading..";
  userDiv.forEach
  getUser();
});*/

/*let btn = document.getElementById("btn");
let product = document.getElementById("product");
async function getProduct() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) {
      throw new Error("Api failed");
    }
    let data = await response.json();
    product.innerText = "";
    data.forEach((item) => {
      let para = document.createElement("p");
      para.innerText = item.title + "-$" + item.price;
      product.appendChild(para);
    });
  } catch (error) {
    product.innerText = "something went wrong";
  }
}

btn.addEventListener("click", () => {
  product.innerText = "Loading...";
  getProduct();
});
*/

let btn = document.getElementById("btn");
let inp = document.getElementById("search");
let divUser = document.getElementById("user");

let allUser = [];

async function getUser() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Api failed");
    }

    let data = await response.json();

    allUser = data;

    showUsers(allUser);
  } catch (error) {
    divUser.innerText = "Something went wrong";
  }
}

function showUsers(users) {
  divUser.innerText = "";

  users.forEach((user) => {
    let para = document.createElement("p");

    para.innerText = user.name;

    divUser.appendChild(para);
  });
}

inp.addEventListener("input", () => {
  let newUser = allUser.filter((user) => {
    return user.name.toLowerCase().includes(inp.value.toLowerCase());
  });

  showUsers(newUser);
});

btn.addEventListener("click", () => {
  divUser.innerText = "Loading...";

  getUser();
});
