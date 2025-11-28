// Botón final
document.getElementById("btn-sorpresa").addEventListener("click", function() {
    window.location.href = "cumple-danny.html"; 
});


// Generador de confeti
const container = document.getElementById("confeti-container");

for (let i = 0; i < 40; i++) {
    const confeti = document.createElement("div");
    confeti.classList.add("confeti");

    confeti.style.left = Math.random() * 100 + "vw";
    confeti.style.backgroundColor = ["#ffd5cd","#ffe1d8","#fff5f0","#ffbebe"][Math.floor(Math.random()*4)];
    confeti.style.animationDuration = (Math.random() * 2 + 2) + "s";

    container.appendChild(confeti);
}
