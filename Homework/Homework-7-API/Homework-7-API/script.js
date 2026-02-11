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
let getID;

// Block fecht data 
const getItems = () =>{
    tbody.innerHTML = ""
    fetch(BaseURL)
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
    event.preventDefault();
    
    if(validation()){
        let item = {
            title: getTitle.value,
            description: getDescription.value,
            published: getPublished.checked
        }
        fetch(getID?BaseURL+getID:BaseURL, {
            method: getID ? "put" : "post",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(item)
        })
        .then(res =>res.json())
        .then(data =>{
            getItems();
            myForm.reset();
            getID = null;

            Button.innerHTML = "Submit";
        })
    }else{
        return;
    }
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

// Block Edit Item
const editItem = (id)=>{
    getID = id;
    fetch(BaseURL+id)
    .then(res =>res.json())
    .then(item =>{
        getTitle.value = item.title;
        getDescription.value = item.description;
        getPublished.checked = item.published;

        Button.innerHTML = "Update";
    })
}

//Block update item
const updateItem = (id)=>{
    if(validation()){
        let item = {
            title: getTitle.value.trim(),
            description: getDescription.value.trim(),
            published: getPublished.checked
        }
        fetch(BaseURL+id, {
            method: "put",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(item)
        })
        .then(res =>res.json())
        .then(data =>{
            getItems();
            myForm.reset();
        })
    }else{
        return;
    }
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