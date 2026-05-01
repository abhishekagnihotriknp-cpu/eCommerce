
const products = [
 {name:'Wireless Headphones', price:'$99', img:'https://via.placeholder.com/300'},
 {name:'Smart Watch', price:'$149', img:'https://via.placeholder.com/300'},
 {name:'Shoes', price:'$79', img:'https://via.placeholder.com/300'},
 {name:'Backpack', price:'$59', img:'https://via.placeholder.com/300'},
 {name:'Camera', price:'$499', img:'https://via.placeholder.com/300'},
 {name:'Laptop', price:'$999', img:'https://via.placeholder.com/300'}
];

const container = document.querySelector('.products');

products.forEach(p => {
  container.innerHTML += `
  <div class="card">
    <img src="${p.img}">
    <div class="card-content">
      <h3>${p.name}</h3>
      <p class="price">${p.price}</p>
      <a href="#" class="btn">Add to Cart</a>
    </div>
  </div>`;
});
