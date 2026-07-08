const pages=document.querySelectorAll(".page");

function changePage(id){

pages.forEach(page=>{

page.classList.remove("active");

});

document.getElementById(id).classList.add("active");

}

const xp=document.querySelector(".xp");

setTimeout(()=>{

xp.style.width="25%";

},500);

const trainButton=document.getElementById("trainButton");

trainButton.addEventListener("click",()=>{

alert("🏐 Entrenamiento completado.");

});
