


let tbody = document.querySelector("#productTable");
let products = JSON.parse(localStorage.getItem("products"));

function displayProducts () {
    let row = "";
    products.forEach((product, index) => {
        row += `
            <tr>
              <td>${index + 1   }</td>
              <td>${product.name}</td>
              <td>${product.price}</td>
              <td>
                <button class="btn btn-danger" onclick="deleteProduct(${index})">Delete</button>  
              </td>
            </tr>
        `;
    });
    tbody.innerHTML = row
}

function deleteProduct (index) {
    products.splice(index, 1)
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}


displayProducts()

