const productForm = document.getElementById('productForm');
const productsList = document.getElementById('productsList');

productForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('productName').value.trim();
  const price = document.getElementById('productPrice').value.trim();
  const category = document.getElementById('productCategory').value.trim();
  const image = document.getElementById('productImage').value.trim();

  
  const productHTML = `
    <div class="product-item">
      <h3>${name}</h3>
      <p>السعر: ${price} جنيه</p>
      <p>النوع: ${category}</p>
      <img src="${image}" alt="${name}" />
    </div>
  `;
  productsList.innerHTML += productHTML;

  productForm.reset();
});
