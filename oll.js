let note = document.querySelector(".note");
let infoCard = document.querySelector(".info-card");
let selectedItems = [];
let tbl = document.querySelector("table")



selectedItems = JSON.parse(localStorage.getItem("ollSelected")) || [];

selectedItems.forEach(value => {
  let cell = Array.from(tbl.querySelectorAll(".name")).find(td => td.innerText === value);
  if (cell) {
    cell.parentNode.classList.add("selected-case");
  }
});

tbl.addEventListener("dblclick", (e) => {
    if (e.target.className === "name") {
        e.target.parentNode.classList.add("selected-case");
        let value = e.target.innerText;
        if (!selectedItems.includes(value)) {
            selectedItems.push(value);
        }else{
                e.target.parentNode.classList.remove("selected-case");
                selectedItems.pop(value);
        }
        localStorage.setItem("ollSelected", JSON.stringify(selectedItems));
    }
})
let items = [];
let data = localStorage.getItem("ollSelected");
if(data){
    items = JSON.parse(data);
}
items.forEach(Element => {
    
});

note.addEventListener("click",(e)=>{
    infoCard.style.display = "block"
});

window.addEventListener("click", (e) => {
    if (!note.contains(e.target) && !infoCard.contains(e.target)) {
      infoCard.style.display = "none";
    }
});