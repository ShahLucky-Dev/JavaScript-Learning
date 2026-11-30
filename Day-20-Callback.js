function food() {
  console.log("pizza ready");
}

function kitchen(callback) {
  console.log("cooking");

  callback();
  console.log("served");
}

kitchen(food);

function greet() {
  console.log("good morning");
}

function welcome(callback) {
  callback();
}

welcome(greet);

function addition() {
  console.log(10 + 20);
}

function complete(callback) {
  callback();
  console.log("addition completed");
}

complete(addition);

function student() {
  console.log("lucky");
}

function course(callback) {
  callback();
  console.log("bca");
}

course(student);

function orderFood() {
  console.log("food deleverd");
}

function Prep(callback) {
  callback();

  console.log("food is preparing");
}

Prep(orderFood);

function payment() {
  console.log("payment succefull ");
}

function conf(callback) {
  callback();
  console.log("order confirm");
}

conf(payment);
