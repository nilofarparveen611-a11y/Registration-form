let form = document.querySelector("form");
let username = document.getElementById("username");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirm-password");
let btn = document.querySelector("button")
let formGroup = document.querySelectorAll(".form-group")
let textContainer = document.querySelectorAll("small")

let allInput = [username, email, password, confirmPassword];







btn.addEventListener("click", (e) => {
    e.preventDefault();
    let isValid = true;

    formGroup.forEach((group) => {
        let input = group.querySelector("input");
        let textContainer = group.querySelector("small");
        

        if (input.value === "") {
            group.classList.add("error");
            group.classList.remove("success");
            textContainer.style.display = "block";
            textContainer.textContent = "Please fill this field";
            isValid = false;
        } 

        else if (input.id === "email" && !input.value.includes("@")) {
    group.classList.add("error");
    group.classList.remove("success");
    textContainer.style.display = "block";
    textContainer.textContent = "Please enter a valid email";
    isValid = false;
}
    
        else if(input.id ==="password" && input.value.length< 16){
            group.classList.add("error");
            group.classList.remove("success")
            textContainer.style.display = "block"
            textContainer.textContent ="Password must contain at least 16 characters include Uppercase letters, numbers and special characters"
            isValid = false;
        }
        else if(input.id === "confirm-password" && input.value !== password.value){
            group.classList.add("error");
            group.classList.remove("success")
            textContainer.style.display = "block"
            textContainer.textContent ="Passwords do not match"
            isValid = false;
            
        }
        
        
        
        else {
            group.classList.remove("error");
            group.classList.add("success");
            textContainer.textContent = "";
            
        }
    });

    if (isValid){
        alert("Congratulations! Registration successful :)");
        setTimeout(()=>{
          alert("Reload the page to clear the form")
        },1000);
      
    }
});




