fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(data =>{
    data = data.products;
    console.log(data)
    let productList = document.querySelector("#productList");
    for(let e of data){
        productList.innerHTML +=`
            <div class="col-md-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <!-- Product Image -->
                    <img src="${e.thumbnail}" class="card-img-top product-img" alt="Product Image">
                    <!-- Card Body -->
                    <div class="card-body">
                        <span class="badge bg-primary mb-2">${e.category}</span>

                        <h5 class="card-title mt-2">
                            ${e.title}
                        </h5>

                        <p class="card-text product-desc">
                            ${e.description}
                        </p>


                        <h6 class="text-success fw-bold">
                            $${e.price}
                        </h6>
                    </div>

                    <!-- Card Footer -->
                    <div class="card-footer bg-white border-0">
                        <button class="btn btn-outline-primary w-100" onclick="detailPage(${e.id})">
                            View Details
                        </button>
                    </div>

                </div>
            </div> `
    }  
})

function detailPage(id){
    // console.log(window)
    //go to page view product detail
    window.location.href = `view_productDetail.html?id=${id}`;

}