const url = "https://jsonplaceholder.typicode.com/todos";
fetch(url, {
  method: "POST", // PUT, PATCH, DELETE, GET
  body: JSON.stringify({ title: "Hola Mundo" }),
  headers: {
    "Content-Type": "application/json",
    Authorization: "api key",
  },
})
  .then((response) => {
    if (response.ok) {
      return response.text();
    }
    return Promise.reject(response.status);
  })
  .then((data) => console.log(data))
  .catch((message) => console.log(message));
