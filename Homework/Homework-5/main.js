let formCard = document.getElementById("formCard");
let studentForm = document.getElementById("studentForm");

let enName = document.querySelector("#enName");
let enNameError = document.getElementById("enNameError");

let khName = document.querySelector("#khName");
let khNameError = document.getElementById("khNameError");

let gender = document.querySelectorAll("input[name='gender']");
let genderError = document.querySelector("#genderError");

let email = document.getElementById("email");
let emailError = document.querySelector("#emailError");

let phone = document.getElementById("phone");
let phoneError = document.getElementById("phoneError");

let subjects = document.querySelectorAll(".subject");
let subjectError = document.getElementById("subjectError");

let resultCard = document.getElementById("resultCard");
let result = document.getElementById("result");

registerStudent=(event)=>{
    event.preventDefault();
    result.innerHTML = '';
    if(enName.value.trim()){
        result.innerHTML += `English Name : ${enName.value} <br>`;
        enNameError.innerHTML = '';
    }else{
        enNameError.innerHTML = 'Please enter your English name!';
    }

    if(khName.value.trim()){
        result.innerHTML += `Khmer Name : ${khName.value} <br>`;
        khNameError.innerHTML = '';
    }else{
        khNameError.innerHTML = 'Please enter your Khmer name!';
    }

    let arrays = [];
    for(let g of gender){
        if(g.checked){
            arrays.push(g);
        }
    }
    if(arrays.length == 1){
        arrays.forEach((e, i) => {
            result.innerHTML += `Gender : ${e.value} <br>`;
            genderError.innerHTML = '';
        });
    }else{
        genderError.innerHTML = 'Please enter your gender!';
    }

    if(email.value.trim()){
        result.innerHTML += `Email : ${email.value} <br>`;
        emailError.innerHTML = '';
    }else{
        emailError.innerHTML = 'Please enter your email!';
    }

    if(phone.value.trim()){
        result.innerHTML += `Phone Number : ${phone.value} <br>`;
        phoneError.innerHTML = '';
    }else{
        phoneError.innerHTML = 'Please enter your phone number!';
    }

    let arraySubs = [];
    for(let s of subjects){
        if(s.checked){
            arraySubs.push(s);
        }
    }
    let resultSub = 'Subject : ';
    if(arraySubs.length > 0){
        arraySubs.forEach((e, i) => {
            if(i == 0){
                resultSub += e.value;
            }else if(arraySubs.length == i+1){
                resultSub += ` and ${e.value}`;
            }else{
                resultSub += `, ${e.value}`;
            }
        });
        result.innerHTML += resultSub;
        subjectError.innerHTML = '';
    }else{
        subjectError.innerHTML = 'Please enter subject!';
    }

    if(enName.value && khName.value && arrays.length && email.value && phone.value && arraySubs.length){
        resultCard.classList.remove("d-none");
        formCard.classList.add("d-none");
        // formCard.style.display = 'none';
    }
};

resetForm = function(){
    event.preventDefault();

    studentForm.reset();
    enNameError.innerHTML = "";
    khNameError.innerHTML = "";
    genderError.innerHTML = "";
    emailError.innerHTML = "";
    phoneError.innerHTML = "";
    subjectError.innerHTML = "";
};
