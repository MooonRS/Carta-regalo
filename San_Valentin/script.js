
const textos = [
  "Gracias por existir 🌹",
  "Me haces muy feliz 😊",
  "Te amo mi vida 💖",
  "Por siempre ♾️",
  "Mi fisio favorito 🩺",
  "Eres mi lugar seguro ✨",
  "Mi chinitos💞",
  "Pompisssssss🩷",
  "Eres mi sol ☀️",
  "Eres mi hogar 🏠",
  "Cada día contigo es mágico ✨",
  "Eres mi paz 🕊️",
  "Contigo todo es mejor ✨",
  "Te amare por siempre❤️‍🩹",
  "Eres el amor para mi vida👩🏻‍🤝‍👨🏽"
  
];

const fotos = [
  "imagenes/imagen1.jpeg",
  "imagenes/imagen2.jpeg",
  "imagenes/imagen3.jpeg",
  "imagenes/imagen4.jpeg",
  "imagenes/imagen5.jpeg",
  "imagenes/imagen6.jpeg",
  "imagenes/imagen7.jpeg",
  "imagenes/imagen8.jpeg",
  "imagenes/imagen9.jpeg",
  "imagenes/imagen10.jpeg",
  "imagenes/imagen11.jpeg"
];


let intervalBurbujas;
let intervalFotos;
let intervalCorazones;


function crearBurbuja(texto) {
  const burbuja = document.createElement("div");
  burbuja.className = "burbuja";
  burbuja.innerText = texto;
  burbuja.style.left = Math.random() * 80 + "%";
  burbuja.style.bottom = "0px";
  document.body.appendChild(burbuja);
  setTimeout(() => burbuja.remove(), 5000);
}

function crearCorazonCaja() {
  const caja = document.getElementById("caja");
  const rect = caja.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const corazon = document.createElement("div");
    corazon.innerHTML = ["💖", "💘", "💗", "💓", "💞", "💕"][Math.floor(Math.random() * 6)];
    corazon.style.position = "fixed";
    corazon.style.left = rect.left + rect.width / 2 + "px";
    corazon.style.top = rect.top + rect.height / 2 + "px";
    const size = Math.random() * 35 + 20;
    corazon.style.fontSize = size + "px";
    corazon.style.pointerEvents = "none";
    document.body.appendChild(corazon);
    const angulo = Math.random() * 2 * Math.PI;
    const distancia = Math.random() * 200 + 50;
    const x = Math.cos(angulo) * distancia;
    const y = Math.sin(angulo) * distancia;
    const duracion = 400 + size * 20;
    corazon.animate(
      [{ transform: "translate(0,0) scale(1)", opacity: 1 },
       { transform: `translate(${x}px, ${y}px) scale(1.3)`, opacity: 0 }],
      { duration: duracion, easing: "ease-out" }
    );
    setTimeout(() => corazon.remove(), duracion);
  }
}

function crearFotoCorazon() {
  const img = document.createElement("img");
  img.src = fotos[Math.floor(Math.random() * fotos.length)];
  img.className = "foto-corazon";
  const size = Math.random() * 60 + 90;
  img.style.width = size + "px";
  img.style.height = size + "px";
  img.style.position = "fixed";
  img.style.left = Math.random() * window.innerWidth + "px";
  img.style.bottom = "-100px";
  img.style.setProperty("--x", Math.random() * 200 - 100 + "px");
  img.style.setProperty("--y", -(Math.random() * 400 + 200) + "px");

  img.onclick = () => {
    const beso = document.getElementById("sonidoBeso");
    if (beso) {
      beso.currentTime = 0;
      beso.play().catch(() => {});
    }
    const rect = img.getBoundingClientRect();
    explotarCorazones(rect.left, rect.top);
    polvoMagico(rect.left, rect.top);
    img.remove();
  };

  document.body.appendChild(img);
  setTimeout(() => { if (img.parentNode) img.remove(); }, 7000);
}

function explotarCorazones(x, y) {
  for (let i = 0; i < 12; i++) {
    const c = document.createElement("div");
    c.innerHTML = "💖";
    c.style.position = "fixed";
    c.style.left = x + "px";
    c.style.top = y + "px";
    c.style.fontSize = Math.random() * 35 + 25 + "px";
    const angulo = Math.random() * 360;
    const distancia = Math.random() * 150 + 50;
    c.animate(
      [{ transform: "translate(0,0)", opacity: 1 },
       { transform: `translate(${Math.cos(angulo) * distancia}px, ${Math.sin(angulo) * distancia}px)`, opacity: 0 }],
      { duration: 800, easing: "ease-out" }
    );
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 800);
  }
}

function polvoMagico(x, y) {
  for (let i = 0; i < 25; i++) {
    const particula = document.createElement("div");
    particula.className = "particula";
    particula.style.left = x + "px";
    particula.style.top = y + "px";
    particula.style.setProperty("--x", Math.random() * 200 - 100 + "px");
    particula.style.setProperty("--y", Math.random() * 200 - 100 + "px");
    document.body.appendChild(particula);
    setTimeout(() => particula.remove(), 1500);
  }
}


document.addEventListener("DOMContentLoaded", () => {
  const caja = document.getElementById("caja");
  const papelito = document.getElementById("papelito");
  const carta = document.getElementById("carta");
  const musica = document.getElementById("musica");


  caja.addEventListener("click", () => {
    if (!caja.classList.contains("abierta")) {
      caja.classList.add("abierta");
      musica.play().catch(() => {});

      intervalBurbujas = setInterval(() => {
        
        crearBurbuja(textos[Math.floor(Math.random() * textos.length)]);
      }, 400);

      intervalFotos = setInterval(() => {
        crearFotoCorazon();
      }, 800);

      intervalCorazones = setInterval(() => {
        crearCorazonCaja();
      }, 500);
    }
  });

  
  papelito.addEventListener("click", () => {
    carta.classList.toggle("abierta");
  });
});
