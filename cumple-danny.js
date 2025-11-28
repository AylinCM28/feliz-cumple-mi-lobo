// Mostrar carta completa al hacer clic
document.getElementById("btn-ver-carta").addEventListener("click", function(){
    document.getElementById("carta-completa").style.display = "block";
    this.parentElement.style.display = "none";
});

// Botón que lleva a la ubicación
document.getElementById("btn-ubicacion").addEventListener("click", function(){
    window.location.href = "https://maps.app.goo.gl/3WHW3teGfEPFZcJk6"; 
});

// Generador de confeti
const container = document.getElementById("confeti-container");

for (let i=0; i<40; i++){
    const confeti = document.createElement("div");
    confeti.classList.add("confeti");
    confeti.style.left = Math.random()*100 + "vw";
    confeti.style.backgroundColor = ["#ffd5cd","#ffe1d8","#fff5f0","#ffbebe"][Math.floor(Math.random()*4)];
    confeti.style.animationDuration = (Math.random()*2+2) + "s";
    container.appendChild(confeti);
}
