const BaseURL = `https://api-crud-yrvv.onrender.com/api/tutorials/`;
let tbody = document.querySelector("#postTableBody");
let getTitle = document.getElementById("title");
let getDescription = document.getElementById("description");
let messageTitle = document.getElementById("error-title");
let messageDescription = document.getElementById("error-description");
let getPublished = document.getElementById("published");
let myForm = document.getElementById("my-form");
let isvalide = true;
let Button = document.getElementById("BTN");
let title_form = document.querySelector(".title-form");
let isID = null;
let datapublish = document.getElementById("publish");


// Block fecht data 
const getItems = () =>{
    tbody.innerHTML = ""
    if(datapublish.checked){
        url = BaseURL+"published"
    }else{
        url=BaseURL
    }
    // (datapublish.checked)?url = BaseURL+"published":url=BaseURL
    fetch(url)
    .then(res =>res.json())
    .then(items =>{
        console.log(items);
        for(let item of items){
            console.log(item);
            let tr = `
                <tr>
                    <td>${item.id}</td>
                    <td>${item.title}</td>
                    <td>${item.description}</td>
                    <td class="${(item.published)?'text-success':'text-danger'}" >${(item.published)?'Yes':'No'}</td>
                    <td>
                        <button class="btn btn-sm btn-warning me-1" onclick="editItem(${item.id})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                    </td>
                </tr>
                `
            tbody.innerHTML += tr;
        }
    })

}

// Block create data 
const createItem =() =>{
    if(validation()){
        let item = {
            title: getTitle.value,
            description: getDescription.value,
            published: getPublished.checked
        }
        fetch(BaseURL, {
            method: "post",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(item)
        })
        .then(res =>res.json())
        .then(data =>{
            getItems();
            myForm.reset();
            title_form.innerHTML = "Create New Item"
        })
    }else{
        return;
    }
}

//main action
function mainAction(){
    event.preventDefault();
    if(isID == null){
        createItem();
    }else{
        if(validation()){
            updateItem()
        }else{
            return;
        }
        isID = null;
        Button.innerHTML = "Submit";
    }
}

// Block Edit Item
const editItem = (id)=>{
    isID = id;
    fetch(BaseURL+id)
    .then(res =>res.json())
    .then(item =>{
        getTitle.value = item.title;
        getDescription.value = item.description;
        getPublished.checked = item.published;

        Button.innerHTML = "Update";
        title_form.innerHTML = "Update Item"
    })
}

//Block update item
const updateItem = ()=>{
    // if(validation()){
        let item = {
            title: getTitle.value,
            description: getDescription.value,
            published: getPublished.checked
        }
        fetch(BaseURL+isID, {
            method: "put",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(item)
        })
        .then(res =>res.json())
        .then(data =>{
            alert(item)
            getItems();
            myForm.reset();
        })
    // }else{
        // return;
    // }
}

//Block validation form
function validation(){
    if(!getTitle.value){
        isvalide = false;
        messageTitle.innerHTML = "Please enter title!"
    }else{
        isvalide = true;
        messageTitle.innerHTML = ""
    }
    if(!getDescription.value){
        isvalide = false;
        messageDescription.innerHTML = "Please enter description!"
    }else{
        isvalide = true;
        messageDescription.innerHTML = ""
    }
    return isvalide;
}

// if()
// block delete item
const deleteItem=(id)=>{
    fetch(BaseURL+id, {
        method: "delete",
    })
    .then(res =>res.json())
    .then(data =>{
        getItems();
    })
}
//call function
getItems();