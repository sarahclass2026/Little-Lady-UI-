let cart = JSON.parse(localStorage.getItem("cart")) || [];
let lastOrder = JSON.parse(localStorage.getItem("lastOrder"));

let box = document.getElementById("cart-items");

function render(list){
 box.innerHTML="";
 let total=0;

 list.forEach(item=>{
  total += item.price * item.qty;

  box.innerHTML += `
  <div class='card p-3 mb-2'>
    ${item.name} - ${item.qty} × $${item.price}
  </div>`;
 });

 document.getElementById("total").innerText = "Total: $" + total;
}

if(window.location.search.includes("done") && lastOrder){

 render(lastOrder);

 let splash = document.createElement("div");
 splash.id = "splash";

 splash.innerHTML = `
  <img src="images/Curtain.jpg" width="200">

  <h2 style="color: aliceblue; margin-top:15px;">
     Thank you for choosing Little Lady.👩🛍️
  </h2>

  <br>
  <br>
  <br>
  <br>
  <br>
  <br>

  <p style="color:white;">
   Were you satisfied with your purchase with Little Lady?👩🛍️🤔
  </p>

  <input id="feedbackInput" type="text" placeholder="Write your comment..."
  style="padding:2px; width:20%; border-radius:2px; border:none; margin-top:10px;">

  <br>

  <button onclick="saveFeedback()" 
  style="margin-top:10px; padding:6px 15px; border:none; border-radius:8px; background:#ffc107;">
    💾 Save
  </button>
`;
 document.body.appendChild(splash);

 localStorage.removeItem("lastOrder");

}else{

 render(cart);
}

