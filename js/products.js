

let PRODUCTS = []; // Global product list

console.log(PRODUCTS);


// Load and render products
export async function loadProducts() {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";

  const res = await fetch("../data/product.json");
  PRODUCTS = await res.json(); // Save globally

  renderProducts(PRODUCTS);
}



export function renderProducts(list){
const container = document.getElementById("products");
if(!container) return;
container.innerHTML = '';

  list.forEach(product => {
        container.innerHTML += `
       <div class="product_grid">
        <div class="product_img">
            <img src="${product.img}">
        </div>
        <div class="product_text">
            <h4>${product.name}</h4>
            <p>${product.category}</p>
            <p class="price">$${product.price}</p>
             <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
          
             `;
    });
    
}




// Filter logic

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = Number(priceFilter.value);

    const filtered = PRODUCTS.filter(product => 
        product.name.toLowerCase().includes(searchText) &&
        (selectedCategory === "All" || product.category === selectedCategory) && 
        product.price < selectedPrice
    );
     renderProducts(filtered);
   
}

//Event listeners
if(searchInput && categoryFilter && priceFilter){
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);
}



// Init display

loadProducts();












export function getProductById(id){
return PRODUCTS.find(p => p.id === id);

}

