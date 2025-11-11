let btn = document.querySelector("#register");
const form = document.querySelector("#input-form");
let firstPassword = document.querySelector("#pass1");
let secondPassword = document.querySelector("#pass2");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    if(firstPassword.value === secondPassword.value){
        enterSite();
    }  
    else{
        alert("The password is not same");
    }
})

let enterSite = ()=>{
    window.location.href = "login_page.html";
}