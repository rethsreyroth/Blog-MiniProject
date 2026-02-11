// let name = document.getElementById("name");
// let price = document.getElementById("price");
// let nameError = document.getElementById("nameError");
// let priceError = document.getElementById("priceError");
// let form_control = document.querySelector(".form-control");
// function validateName(){
//     if(name.value.length < 4){
//         nameError.innerHTML = "Name must be least 3 characters";
//         nameError.style.color ="red";
//         nameError.removeAttribute("class", "invalid-feedback");
//         form_control.classList.add("border-danger");
//     }else{
//         nameError.innerHTML = "";
//         form_control.classList.remove("border-danger");
//     }
// }
// function validatePrice(){
//     if(price.value == 0){
//         priceError.innerHTML = "Name must be least 0 characters";
//         priceError.style.color ="red";
//         priceError.removeAttribute("class", "invalid-feedback");
//         form_control.classList.add("border-danger");
//     }else{
//         priceError.innerHTML = "";
//         form_control.classList.remove("border-danger");
//     } 
// }
// let Product_list = [];
// saveProduct = () =>{
//     let Product = {n: name.value, p: price.value};
//     Product_list.push(Product);;
//     if(name.value.length > 3 && price.value != 0){
//         localStorage.setItem("Product", JSON.stringify(Product_list));
//     }
//     if(!name.value || name.value.length < 3){
//         nameError.innerHTML = "Name is required!";
//         nameError.setAttribute("class", "text-danger")
//     }else{
//         nameError.innerHTML = "";
//     }
//     if(!price.value){
//         priceError.innerHTML = "Price is required!";
//         priceError.setAttribute("class", "text-danger")
//     }else{
//         priceError.innerHTML = "";
//     }
    
// }
// let totalProducts = document.getElementById("totalProducts");
// let total = JSON.parse(localStorage.getItem("Product"));
// console.log(total.length);
// document.getElementById("totalProducts").innerHTML = total.length;

// totalProducts.innerHTML = total.length;

let tbody = document.getElementById("productTable");
let Products = JSON.parse(localStorage.getItem("Product"));
// tbody.innerHTML += `
//     <tr>
//         <td>${name.value}</td>
//         <td>${price.value}</td>
//         <td>${price.value}</td>
//     </tr>
// `;

