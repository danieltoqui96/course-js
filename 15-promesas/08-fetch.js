const url = fetch("https://jsonplaceholder.typicode.com/todos/1")
  .then((response) => {
    console.log(response);

    if (response.ok) {
      return response.text();
    }
    return Promise.reject(response.status);
  })
  .then((data) => console.log(data))
  .catch((message) => console.log(message));
