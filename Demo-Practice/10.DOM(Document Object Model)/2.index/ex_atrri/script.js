let studentName = document.querySelector("#studentName");
function edit(){
    // element.setAtrribute("nameAtrribute", "value");
    studentName.removeAttribute("readonly");
}
function lock(){
    // element.setAtrribute("nameAtrribute", "value");
    studentName.setAttribute("readonly", "true");
    // console.log(studentName);
    
}