document.getElementById("checkout-form").addEventListener("submit", function(e){
 e.preventDefault();

 let cart = JSON.parse(localStorage.getItem("cart")) || [];

 localStorage.setItem("lastOrder", JSON.stringify(cart));
 localStorage.removeItem("cart");

 window.location.href = "cart.html?done=1";
});