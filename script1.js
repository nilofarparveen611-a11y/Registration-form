let landingPageBtn = document.getElementById("landing-page-btn");
let landingContainer = document.querySelector(".main-container");
let loginContainer = document.querySelector(".login-container")
let backToHome = document.getElementById("back-to-home");
let loginBtn = document.getElementById("login-btn");
let loginFormGroup = document.querySelector(".login-form-group");
let loginUsername = document.getElementById("login-username");
let loginPassword = document.getElementById("login-password");


let arr = [loginUsername, loginPassword];


landingPageBtn.addEventListener("click", ()=>{
    landingContainer.style.display = "none"
    loginContainer.style.display = "flex"

});
backToHome.addEventListener("click", ()=>{
    loginContainer.style.display ="none"
    landingContainer.style.display = " flex"
});



loginBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    let isValid = true;

    arr.forEach((input)=>{
    if(input.value === ""){
        alert("Please add your username and password");
        isValid = false;
    }
});
if(isValid){
        alert("Congratulations! login successful")
    }

});

