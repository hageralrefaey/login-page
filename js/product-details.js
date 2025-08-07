
let id = window.location.search.slice(4); 

fetch(`https://dummyjson.com/products/${id}`)
  .then(response => response.json())
  .then(data => displayData(data));

function displayData(data){
  document.querySelector(".img").innerHTML = `<img src="${data.thumbnail}" alt="${data.title}" style="max-width:300px">`;

  document.querySelector(".info").innerHTML = `
    <h2>${data.title}</h2>
    <p><strong>Price:</strong> $${data.price}</p>
    <p><strong>Description:</strong> ${data.description}</p>
    <p><strong>Brand:</strong> ${data.brand}</p>
    <p><strong>Category:</strong> ${data.category}</p>
    <p><strong>Stock:</strong> ${data.stock}</p>
  `;
}