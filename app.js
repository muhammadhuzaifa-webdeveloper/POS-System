
// ================= DATA =================
let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];
let report = JSON.parse(localStorage.getItem("report")) || [];
let selectedProduct = null;

// ================= DOM READY FIX =================
window.onload = function(){

  // Name → Price focus
  document.getElementById("name").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
      e.preventDefault();
      document.getElementById("price").focus();
    }
  });

  // Price → Add product
  document.getElementById("price").addEventListener("keydown", function(e){
    if(e.key === "Enter"){
      e.preventDefault();
      addProduct();
    }
  });

};

// ================= GLOBAL ENTER (FAST BILLING) =================
document.addEventListener("keydown", function(e){
  if(e.key === "Enter"){
    if(selectedProduct){
      addToCart(selectedProduct);
    }
  }
});


// ================= PRODUCT =================

function addProduct(){
  let name = document.getElementById("name").value.trim();
  let price = document.getElementById("price").value.trim();

  if(!name || !price){
    alert("Fill all fields");
    return;
  }

  products.push({name, price});
  localStorage.setItem("products", JSON.stringify(products));

  document.getElementById("name").value="";
  document.getElementById("price").value="";
  document.getElementById("name").focus();

  renderProducts(products);
}

function deleteProduct(index){
  products.splice(index,1);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts(products);
}

function searchProducts(){
  let text = document.getElementById("search").value.toLowerCase();

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(text)
  );

  renderProducts(filtered);
}

function toggleProducts(){
  document.getElementById("productList").classList.toggle("d-none");
}

function renderProducts(list){
  let ul = document.getElementById("productList");
  ul.innerHTML = "";

  list.forEach((p)=>{
    let realIndex = products.findIndex(item =>
      item.name === p.name && item.price == p.price
    );

    let li = document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML = `
      ${p.name} - Rs ${p.price}
      <div>
        <button class="btn btn-sm btn-success">Add</button>
        <button class="btn btn-sm btn-danger">Delete</button>
      </div>
    `;

    let btns = li.querySelectorAll("button");

    // SELECT + ADD
    btns[0].onclick = ()=>{
      selectedProduct = p;
      addToCart(p);
    };

    // DELETE
    btns[1].onclick = ()=> deleteProduct(realIndex);

    ul.appendChild(li);
  });
}


// ================= CART =================

function addToCart(product){
  cart.push(product);
  renderCart();
}

function renderCart(){
  let ul = document.getElementById("cart");
  ul.innerHTML = "";

  let total = 0;

  cart.forEach((item,i)=>{
    total += Number(item.price);

    let li = document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML = `
      ${item.name} - Rs ${item.price}
      <button class="btn btn-sm btn-danger">X</button>
    `;

    li.querySelector("button").onclick = ()=>{
      cart.splice(i,1);
      renderCart();
    };

    ul.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function clearCart(){
  cart = [];
  renderCart();
}


// ================= REPORT =================

function addSummary(){
  if(cart.length === 0){
    alert("Cart empty");
    return;
  }

  let total = cart.reduce((sum,item)=> sum + Number(item.price), 0);

  report.push({
    date: new Date().toLocaleString(),
    total
  });

  localStorage.setItem("report", JSON.stringify(report));

  renderReport();
  clearCart();
}

function deleteReport(index){
  report.splice(index,1);
  localStorage.setItem("report", JSON.stringify(report));
  renderReport();
}

function renderReport(){
  let ul = document.getElementById("report");
  ul.innerHTML = "";

  report.forEach((r,i)=>{
    let li = document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML = `
      <div>
        🕒 ${r.date}<br>
        💰 Rs ${r.total}
      </div>
      <button class="btn btn-sm btn-danger">Delete</button>
    `;

    li.querySelector("button").onclick = ()=> deleteReport(i);

    ul.appendChild(li);
  });
}


// ================= INIT =================

renderProducts(products);
renderReport();