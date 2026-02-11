let username = document.getElementById("username");
let password = document.getElementById("password");
let message = document.querySelector("#message");
function login(){
    if(username.value == "admin" && password.value == "1234"){
        sessionStorage.setItem("Username", username.value);
        message.innerHTML = `Login success✅`;
        message.style.color = "green";
    }else{
        message.innerHTML = `Incorrect username or password!❌`;
        message.style.color = "red";
    }
}
function logout(){
    sessionStorage.removeItem("Username");
        message.innerHTML = `louted success✅`;
        message.style.color = "green";
}