
let productName = document.getElementById("name");
let price = document.getElementById("price");
let nameError = document.getElementById("nameError")
let priceError = document.getElementById("priceError")


let products = JSON.parse(localStorage.getItem("products"))


function validateName () {
    if(productName.value == ""){
        productName.classList.add("is-invalid")
        productName.classList.remove("is-valid")
        nameError.innerHTML = "Product name is required."
        return false
    }

    if(productName.value.length < 3) {
        productName.classList.add("is-invalid")
        productName.classList.remove("is-valid")
        nameError.innerHTML = "Product name must grater than 3 char."
        return false
    }

    productName.classList.remove("is-invalid")
    productName.classList.add("is-valid")
    nameError.innerHTML = ""
    return true;
}



function validatePrice () {
    if(price.value == ""){
        price.classList.add("is-invalid")
        price.classList.remove("is-valid")
        priceError.innerHTML = "Product price is required."
        return false
    }

    if(price.value <= 0) {
        price.classList.add("is-invalid")
        price.classList.remove("is-valid")
        priceError.innerHTML = "Product price must grater than 0."
        return false
    }

    price.classList.remove("is-invalid")
    price.classList.add("is-valid")
    priceError.innerHTML = ""
    return true;
}



function saveProduct() {
    validateProductName = validateName();
    validateProductPrice = validatePrice()
    if(!validateProductName || !validateProductPrice) return;
    products.push({
        name: productName.value,
        price: price.value
    });

    productName.value = ""
    price.value = ""
    localStorage.setItem("products", JSON.stringify(products))
    location.href = "product.html"
}
