function Check(){
    let text4 = document.getElementById("text4");
    let checkClass = text4.classList.contains("text-primary");
    // console.log(checkClass);
    if(checkClass){
        alert("Has text primary class");
    }else{
        alert("Doesn't have text primary class");
    }
}