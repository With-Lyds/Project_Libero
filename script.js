const xpBar = document.querySelector(".xp");

let xp = 0;

window.onload = () => {
    setTimeout(() => {
        xp = 25;
        xpBar.style.width = xp + "%";
    }, 700);
}

const button = document.getElementById("trainButton");

button.addEventListener("click", () => {
    alert("🚧 El modo entrenamiento llegará en la versión 0.2");
});
