let products = [
{id:1,name:"shirt",price:25,image:"images/shirt1.jpg"},
{id:2,name:"shirt",price:28,image:"images/shirt2.jpg"},
{id:3,name:"shirt",price:30,image:"images/shirt3.jpg"},

{id:4,name:"jewelry",price:15,image:"images/jewelry1.jpg"},
{id:5,name:"jewelry",price:18,image:"images/jewelry2.jpg"},
{id:6,name:"jewelry",price:20,image:"images/jewelry3.jpg"},

{id:7,name:"shoes",price:40,image:"images/shoes1.jpg"},
{id:8,name:"shoes",price:45,image:"images/shoes2.jpg"},
{id:9,name:"shoes",price:50,image:"images/shoes3.jpg"},

{id:10,name:"bag",price:35,image:"images/bag1.jpg"},
{id:11,name:"bag",price:38,image:"images/bag2.jpg"},
{id:12,name:"bag",price:42,image:"images/bag3.jpg"},

{id:13,name:"watch",price:60,image:"images/watch1.jpg"},
{id:14,name:"watch",price:65,image:"images/watch2.jpg"},
{id:15,name:"watch",price:70,image:"images/watch3.jpg"},

{id:16,name:"hat",price:20,image:"images/hat1.jpg"},
{id:17,name:"hat",price:22,image:"images/hat2.jpg"},
{id:18,name:"hat",price:24,image:"images/hat3.jpg"}
];

let container = document.getElementById("product-list");

container.innerHTML = "<h5 class='text-center'>Start searching...</h5>";

document.getElementById("search").addEventListener("keyup", function(){
 let val = this.value.toLowerCase().trim();

 if(val === ""){
   container.innerHTML = "<h5 class='text-center'>Start searching...</h5>";
   return;
 }

 let filtered = products.filter(p => p.name.includes(val));

 if(filtered.length === 0){
   container.innerHTML = "<h5 class='text-center text-danger'>No product found</h5>";
 } else {
   displayProducts(filtered);
 }
});

function displayProducts(list){
 container.innerHTML = "";

 list.forEach(p=>{
  container.innerHTML += `
  <div class="col-md-4">
    <div class="card p-3 mb-3">
      <img src="${p.image}" class="card-img-top">
      <h5>${p.name}</h5>
      <p>$${p.price}</p>
      <button class="btn btn-primary" onclick="addToCart(${p.id})">Add</button>
    </div>
  </div>`;
 });
}

function addToCart(id){
 let cart = JSON.parse(localStorage.getItem("cart")) || [];

 let product = products.find(p=>p.id===id);

 let exist = cart.find(i=>i.id===id);

 if(exist){
   exist.qty++;
 }else{
   cart.push({...product, qty:1});
 }

 localStorage.setItem("cart", JSON.stringify(cart));

 alert(product.name + " added!");
}

function toggleDark(){
 document.body.classList.toggle("dark");
}

window.onload = function(){
 setTimeout(()=>{
  document.getElementById("splash").classList.add("hide");
 },2000);
}; 

