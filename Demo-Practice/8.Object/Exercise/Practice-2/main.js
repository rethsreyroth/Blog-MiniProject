let reset = document.getElementById("reset");
let fruit = document.getElementById("fruit");
let price = document.getElementById("price");
let fruit_err = document.getElementById("fruit-err");
let price_err = document.getElementById("price-err");

let add_fruit = [];

let card = document.getElementById("cards");
let total_price = document.getElementById("total-price");
let totalprice = 0;
Submit = () =>{
    event.preventDefault();
    let newfruit = {fruit: fruit.value.trim(), price: price.value.trim()};

    if(newfruit.fruit){
        fruit_err.innerHTML = '';
        fruit.style.border = "2px solid #1f59eda9";
    }else{
        console.log(fruit_err.innerHTML = ` Please input fruit!`)
        fruit.style.border = "2px solid red";
    }

    if(newfruit.price != ""){
        price_err.innerHTML = '';
        price.style.border = "2px solid #1f59eda9";
    }else{      
        console.log(price_err.innerHTML = ` Please input price!`);
        price.style.border = "2px solid red";
    }

    if(newfruit.fruit && newfruit.price){
        add_fruit.push(newfruit);
        console.log(add_fruit);
        reset.reset();
    }
    card.innerHTML = '';
    totalprice = 0;
    for (let i in add_fruit) {
        totalprice += Number(add_fruit[i].price);
        card.innerHTML += `Fruit Name:${add_fruit[i].fruit} price:${add_fruit[i].price}$ <br><br>`;
        console.log(card.innerHTML); 
    } 
    // reset.reset();
}

function TotalPrice(price){
    let finaltotal = totalprice.toLocaleString(); // format money example : 100,000
    total_price.innerHTML = `Total: $${finaltotal}`;   
}