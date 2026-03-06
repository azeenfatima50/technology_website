let cart = localStorage.getItem("cart") || 0;

function addToCart(){
  cart++;
  localStorage.setItem("cart", cart);
  updateCart();
}

function updateCart(){
  document.getElementById("cartCount").innerText = "🛒" + cart;
}

function login(){
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  if(u=="admin" && p=="123"){
    document.getElementById("msg").innerText="Login Successful!";
  } else {
    document.getElementById("msg").innerText="Invalid Username or Password!";
  }
}

updateCart();