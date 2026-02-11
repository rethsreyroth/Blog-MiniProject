
let products = JSON.parse(localStorage.getItem("products"));

document.getElementById("totalProducts").innerHTML = products.length;