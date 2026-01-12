<script>
let qty = 1;

function changeQty(val){
  qty += val;
  if(qty < 1) qty = 1;
  document.getElementById("qty").innerText = qty;
}

function addToCart(name, price){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    product: name,
    price: price,
    qty: qty
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to cart");
}

function updateCartCount(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cartCount").innerText = cart.length;
}

updateCartCount();
</script>