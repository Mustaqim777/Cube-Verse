let contrast = document.querySelector("#night-mode");
let body = document.querySelector("body");


contrast.addEventListener("click",()=>{
    contrast.classList.toggle("animation");
})
contrast.addEventListener("click",()=>{
    body.classList.toggle("dark")
})