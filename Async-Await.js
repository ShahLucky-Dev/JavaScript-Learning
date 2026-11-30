let insta = new Promise((resolve, reject) => {
  resolve("data fetched");
});

async function fetched() {
  let result = await insta;
  console.log(result);
}

fetched();
