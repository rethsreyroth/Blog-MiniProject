let articleForm = document.getElementById("article-form");
let title = document.getElementById("title");
let category = document.getElementById("category");
let content = document.getElementById("content");
let image = document.getElementById("image");
let biImage = document.querySelector("#bi-image");

////base url
const BaseURL = "http://blogs.csm.linkpc.net/api/v1";
let token = localStorage.getItem("token");
//get category
const getCategory=()=>{
    fetch(BaseURL+"/categories?_page=1&_per_page=100&sortBy=name&sortDir=ASC",{
        headers: {
        Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEyMjksImlhdCI6MTc3MDI2NTU0MCwiZXhwIjoxNzcwODcwMzQwfQ.esZ7vtpXCXuuNYxcJ9R3cQSZyul1LEbcwqsTnITQ1R4"
    },
    })
    .then(res =>res.json)
    .then(data=>{
        alert(data);
        // for(let e of data){
        //     console.log(category.innerHTML += `<option value="">${e.category}</option>`);
            
        // }
    })
}
////Create own article
const createArticle=()=>{
    let article={
        title: title.value,
        category: category.value,
        content: content.value,
        image: image.value,
        biImage: biImage.value
    }
    fetch(BaseURL, {
            method: "post",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(title)
        })
    .then(res => res.json)
    .then(data=>{

    })
}



function saveDraftBtn(){
    event.preventDefault();
    // alert();
    // createArticle();
    getCategory();
}
function publishArticle(){
    event.preventDefault();
}