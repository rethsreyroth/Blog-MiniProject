function saveStudent(){
  event.preventDefault();
  //1. get value from form 
    let errorTag = document.querySelectorAll(".text-danger");
    let border_danger = document.querySelectorAll(".border-danger");
    let firstName = document.querySelector("#firstName").value.trim();
    let lastName = document.querySelector("#lastName").value.trim();
    let age = document.querySelector("#age").value.trim();
    let gender = document.querySelector("#gender").value;
    let photo = document.querySelector("#photo").value;

    let studentList = document.querySelector("#studentList");
    
    //2 remove message error
    errorTag.forEach(err => {
        err.innerText = "" ; 
    });

    //3. check validation
    let isvalid = true;
    // 4. check all input
    if(!firstName){
        isvalid = false;
        document.getElementById("firstNameError").innerText = "First name is required!";
    }
    if(!lastName){
      isvalid = false;
      document.getElementById("lastNameError").innerText = "Last name is required!";
    }
    if(!age){
      isvalid = false
      document.getElementById("ageError").innerText = "Age must be greater than 0!";
    }
    if(gender == "Select gender" || !gender){
      isvalid = false
      document.getElementById("genderError").innerText = " Gender is required!";
    }
    if(!photo){
      isvalid = false
      document.getElementById("photoError").innerText = "Select phone name";
    }
    //5. check if isvalid false it will return (stop code)
    if(!isvalid){
        return;
    }

    // for(let student of students){
      studentList.innerHTML += `
            <div class="col-md-4 mb-4">
              <div class="card shadow ${gender == 'Female'?'border-female':'border-male'}">
                  <div class="card-body text-center">
                      <img src="${photo}" class="img-fluid rounded-circle mb-3 w-50">
                      <h5>${firstName +' '+ lastName}</h5>
                      <p class="mb-1">Age: ${age}</p>
                      <p class="mb-0">Gender: ${gender}</p>
                  </div>
              </div>
            </div>`
    // }

}