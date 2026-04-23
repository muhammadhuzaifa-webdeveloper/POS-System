let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];
let report = JSON.parse(localStorage.getItem("report")) || [];

/* ================= PRODUCT ================= */

function addProduct(){
  let name = document.getElementById("name").value.trim();
  let price = Number(document.getElementById("price").value);

  if(!name || !price) return alert("Fill fields");

  products.push({name, price});
  localStorage.setItem("products", JSON.stringify(products));

  document.getElementById("name").value="";
  document.getElementById("price").value="";
  renderProducts(products);
}

function deleteProduct(i){
  products.splice(i,1);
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
  ul.innerHTML="";

  list.forEach((p)=>{
    let index = products.findIndex(x=>x.name===p.name && x.price===p.price);

    let li = document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML=`
      ${p.name} - Rs ${p.price}
      <div>
        <button class="btn btn-sm btn-success">Add</button>
        <button class="btn btn-sm btn-danger">X</button>
      </div>
    `;

    let btns = li.querySelectorAll("button");

    btns[0].onclick=()=> addToCart(p);
    btns[1].onclick=()=> deleteProduct(index);

    ul.appendChild(li);
  });
}

/* ================= CART ================= */

function addToCart(product){
  let found = cart.find(item => item.name === product.name);

  if(found){
    found.qty++;
  } else {
    cart.push({...product, qty:1});
  }

  renderCart();
}

function renderCart(){
  let ul = document.getElementById("cart");
  ul.innerHTML="";
  let total = 0;

  cart.forEach((item,i)=>{
    total += item.price * item.qty;

    let li = document.createElement("li");
    li.className="list-group-item";

    li.innerHTML=`
      <div class="d-flex justify-content-between">
        <div>
          ${item.name} (x${item.qty}) - Rs ${item.price * item.qty}
        </div>
        <div>
          <button class="btn btn-sm btn-success">+</button>
          <button class="btn btn-sm btn-warning">-</button>
          <button class="btn btn-sm btn-danger">X</button>
        </div>
      </div>
    `;

    let btns = li.querySelectorAll("button");

    btns[0].onclick=()=>{ item.qty++; renderCart(); };
    btns[1].onclick=()=>{ item.qty--; if(item.qty<=0) cart.splice(i,1); renderCart(); };
    btns[2].onclick=()=>{ cart.splice(i,1); renderCart(); };

    ul.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function clearCart(){
  cart=[];
  renderCart();
}

/* ================= REPORT ================= */

function addSummary(){
  if(cart.length===0) return alert("Cart empty");

  let total = cart.reduce((sum,i)=> sum + i.price*i.qty, 0);

  report.push({
    date:new Date().toLocaleString(),
    total
  });

  localStorage.setItem("report", JSON.stringify(report));
  renderReport();
  clearCart();
}

function renderReport(){
  let ul=document.getElementById("report");
  ul.innerHTML="";

  report.forEach((r,i)=>{
    let li=document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";

    li.innerHTML=`
      ${r.date} - Rs ${r.total}
      <button class="btn btn-sm btn-danger">X</button>
    `;

    li.querySelector("button").onclick=()=>{
      report.splice(i,1);
      localStorage.setItem("report", JSON.stringify(report));
      renderReport();
    };

    ul.appendChild(li);
  });
}

/* ================= PRINT ================= */

function printBill(){
  let text="----- BILL -----\n";

  cart.forEach(item=>{
    text += `${item.name} x${item.qty} = Rs ${item.price*item.qty}\n`;
  });

  let total = cart.reduce((s,i)=>s+i.price*i.qty,0);

  text += "\nTotal: Rs "+total;

  let win = window.open();
  win.document.write("<pre>"+text+"</pre>");
  win.print();
}

/* INIT */
renderProducts(products);
renderReport();