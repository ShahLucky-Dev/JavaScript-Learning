let insta = new Promise((resolve, reject) => {
  resolve("data fetched");
});

async function fetched() {
  let result = await insta;
  console.log(result);
}

fetched();

let userLogin = new Promise((resolve, reject) => {
  resolve("Login Successful");
});

async function loginUser() {
  try {
    let result = await userLogin;
    console.log(result);
  } catch (error) {
    console.log("not login yet");
  }
}

let user = new Promise((resolve, reject) => {
  reject("Login UnSuccessful");
});

async function loginUser() {
  try {
    let result = await user;
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

loginUser();
