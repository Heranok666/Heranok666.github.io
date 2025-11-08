// Datos extendidos de planetas
const datosPlanetas = {
  sol: {
    nombre: "Sol",
    texto: "Estrella central de nuestro sistema solar. Es una esfera casi perfecta de plasma caliente, que genera energía por fusión nuclear. Contiene más del 99% de la masa total del sistema solar.",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg",
    diametro: "1,391,000 km",
    distancia: "0 km",
    orbita: "No aplica",
    temperatura: "5,500°C (superficie) / 15,000,000°C (núcleo)",
    curiosidad: "¡El Sol es tan grande que podrían caber más de 1 millón de Tierras en su interior!"
  },
  mercurio: {
    nombre: "Mercurio",
    texto: "El planeta más cercano al Sol. Es el más pequeño del sistema solar y no tiene lunas. Su superficie está llena de cráteres debido a impactos de asteroides y cometas.",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg",
    diametro: "4,879 km",
    distancia: "57.9 millones km",
    orbita: "88 días terrestres",
    temperatura: "430°C (día) / -180°C (noche)",
    curiosidad: "¡Un año en Mercurio dura solo 88 días terrestres, pero un día mercuriano dura 59 días terrestres!"
  },
  venus: {
    nombre: "Venus",
    texto: "Segundo planeta del sistema solar, con una atmósfera densa y caliente compuesta principalmente de dióxido de carbono. Es el planeta más caliente debido al efecto invernadero descontrolado.",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    diametro: "12,104 km",
    distancia: "108.2 millones km",
    orbita: "225 días terrestres",
    temperatura: "465°C",
    curiosidad: "¡Venus gira en dirección contraria a la mayoría de los planetas! El sol sale por el oeste y se pone por el este."
  },
  tierra: {
    nombre: "Tierra",
    texto: "Nuestro hogar azul, el único planeta con vida conocida. Tiene una luna natural y una atmósfera rica en oxígeno. El 71% de su superficie está cubierta por agua.",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    diametro: "12,742 km",
    distancia: "149.6 millones km",
    orbita: "365.25 días",
    temperatura: "15°C (promedio)",
    curiosidad: "¡La Tierra es el único planeta que no lleva el nombre de un dios griego o romano!"
  },
  marte: {
    nombre: "Marte",
    texto: "El planeta rojo, con enormes volcanes y un clima frío y seco. Tiene dos lunas pequeñas: Fobos y Deimos. Su color rojo se debe al óxido de hierro en su superficie.",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    diametro: "6,779 km",
    distancia: "227.9 millones km",
    orbita: "687 días terrestres",
    temperatura: "-65°C (promedio)",
    curiosidad: "¡Marte tiene el volcán más grande del sistema solar, el Monte Olimpo, que mide 22 km de altura!"
  },
  jupiter: {
    nombre: "Júpiter",
    texto: "El planeta más grande del sistema solar, con una famosa Gran Mancha Roja que es una tormenta gigante. Tiene al menos 79 lunas y un sistema de anillos tenue.",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    diametro: "139,820 km",
    distancia: "778.5 millones km",
    orbita: "11.9 años terrestres",
    temperatura: "-110°C",
    curiosidad: "¡Júpiter es tan grande que todos los demás planetas del sistema solar podrían caber dentro de él!"
  },
  saturno: {
    nombre: "Saturno",
    texto: "Conocido por sus espectaculares anillos compuestos de hielo y roca. Es el segundo planeta más grande y tiene 82 lunas confirmadas, incluyendo Titán que tiene atmósfera.",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    diametro: "116,460 km",
    distancia: "1.43 billones km",
    orbita: "29.5 años terrestres",
    temperatura: "-140°C",
    curiosidad: "¡Saturno es menos denso que el agua! Flotaría si pudieras encontrar un océano lo suficientemente grande."
  },
  urano: {
    nombre: "Urano",
    texto: "Un gigante helado que rota de lado, probablemente debido a una colisión gigante. Tiene anillos tenues verticales y 27 lunas conocidas. Su color azul se debe al metano en su atmósfera.",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    diametro: "50,724 km",
    distancia: "2.87 billones km",
    orbita: "84 años terrestres",
    temperatura: "-195°C",
    curiosidad: "¡Urano fue el primer planeta descubierto con telescopio! William Herschel lo encontró en 1781."
  },
  neptuno: {
    nombre: "Neptuno",
    texto: "El planeta más lejano del sistema solar, de color azul intenso. Tiene vientos extremadamente fuertes, los más rápidos del sistema solar, que pueden alcanzar 2,100 km/h.",
    img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
    diametro: "49,244 km",
    distancia: "4.5 billones km",
    orbita: "165 años terrestres",
    temperatura: "-200°C",
    curiosidad: "¡Neptuno fue el primer planeta encontrado mediante predicciones matemáticas en lugar de observación directa!"
  }
};

// Elementos DOM
const panel = document.getElementById("infoPanel");
const nombre = document.getElementById("nombrePlaneta");
const img = document.getElementById("imgPlaneta");
const texto = document.getElementById("textoPlaneta");
const diametro = document.getElementById("diametroPlaneta");
const distancia = document.getElementById("distanciaPlaneta");
const orbita = document.getElementById("orbitaPlaneta");
const temperatura = document.getElementById("temperaturaPlaneta");
const cerrar = document.getElementById("cerrarInfo");
const universo = document.getElementById("universo");
const btnPausar = document.getElementById("btnPausar");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnZoomIn = document.getElementById("btnZoomIn");
const btnZoomOut = document.getElementById("btnZoomOut");
const valorEscala = document.getElementById("valorEscala");
const cargando = document.getElementById("cargando");
const botonesPlanetas = document.querySelectorAll('.btn-planeta');

// Variables de estado
let escala = 1;
let animacionesPausadas = false;
let planetaActivo = null;
let isDragging = false;
let startX, startY;
let translateX = 0, translateY = 0;

// Inicialización
function inicializar() {
  // Centrar el universo
  centrarUniverso();
  
  // Cargar imágenes de planetas
  precargarImagenes();
  
  // Inicializar arrastre
  inicializarArrastre();
  
  // Ocultar loading después de un tiempo
  setTimeout(() => {
    cargando.classList.add('oculto');
    setTimeout(() => {
      cargando.style.display = 'none';
    }, 500);
  }, 1500);
}

// Centrar el universo en la pantalla
function centrarUniverso() {
  translateX = 0;
  translateY = 0;
  actualizarVista();
}

// Inicializar funcionalidad de arrastre
function inicializarArrastre() {
  universo.addEventListener('mousedown', iniciarArrastre);
  universo.addEventListener('touchstart', iniciarArrastreTouch);
  
  document.addEventListener('mousemove', arrastrar);
  document.addEventListener('touchmove', arrastrarTouch);
  
  document.addEventListener('mouseup', terminarArrastre);
  document.addEventListener('touchend', terminarArrastre);
}

// Funciones para arrastre con mouse
function iniciarArrastre(e) {
  isDragging = true;
  universo.classList.add('dragging');
  startX = e.clientX - translateX;
  startY = e.clientY - translateY;
}

function arrastrar(e) {
  if (!isDragging) return;
  e.preventDefault();
  
  translateX = e.clientX - startX;
  translateY = e.clientY - startY;
  actualizarVista();
}

// Funciones para arrastre con touch
function iniciarArrastreTouch(e) {
  isDragging = true;
  universo.classList.add('dragging');
  const touch = e.touches[0];
  startX = touch.clientX - translateX;
  startY = touch.clientY - translateY;
}

function arrastrarTouch(e) {
  if (!isDragging) return;
  e.preventDefault();
  
  const touch = e.touches[0];
  translateX = touch.clientX - startX;
  translateY = touch.clientY - startY;
  actualizarVista();
}

function terminarArrastre() {
  isDragging = false;
  universo.classList.remove('dragging');
}

// Precargar imágenes para mejor experiencia
function precargarImagenes() {
  Object.values(datosPlanetas).forEach(planeta => {
    const img = new Image();
    img.src = planeta.img;
  });
}

// Mostrar información del planeta
function mostrarInformacionPlaneta(key) {
  const info = datosPlanetas[key];
  
  if (!info) return;
  
  nombre.textContent = info.nombre;
  img.src = info.img;
  texto.textContent = info.texto;
  diametro.textContent = info.diametro;
  distancia.textContent = info.distancia;
  orbita.textContent = info.orbita;
  temperatura.textContent = info.temperatura;
  
  // Agregar curiosidad si existe
  let curiosidadElement = document.getElementById("curiosidadPlaneta");
  if (!curiosidadElement) {
    curiosidadElement = document.createElement("div");
    curiosidadElement.id = "curiosidadPlaneta";
    curiosidadElement.className = "dato curiosidad";
    document.querySelector(".info-detalles").appendChild(curiosidadElement);
  }
  
  if (info.curiosidad) {
    curiosidadElement.innerHTML = `<strong>💡 Curiosidad:</strong> ${info.curiosidad}`;
    curiosidadElement.style.display = "block";
  } else {
    curiosidadElement.style.display = "none";
  }
  
  // Actualizar botón activo
  if (planetaActivo) {
    planetaActivo.classList.remove('activo');
  }
  
  const botonActivo = document.querySelector(`.btn-planeta[data-planeta="${key}"]`);
  if (botonActivo) {
    botonActivo.classList.add('activo');
    planetaActivo = botonActivo;
  }
  
  panel.classList.add("active");
}

// Actualizar vista con zoom y posición
function actualizarVista() {
  const anchoViewport = window.innerWidth;
  const altoViewport = window.innerHeight;
  const centroX = (anchoViewport - 2000) / 2;
  const centroY = (altoViewport - 2000) / 2;
  
  universo.style.transform = `translate(${centroX + translateX}px, ${centroY + translateY}px) scale(${escala})`;
  valorEscala.textContent = `${Math.round(escala * 100)}%`;
}

// EVENTOS PARA BOTONES DE PLANETAS
botonesPlanetas.forEach(boton => {
  boton.addEventListener("click", () => {
    const key = boton.dataset.planeta;
    mostrarInformacionPlaneta(key);
  });
});

// También mantener los clics en los planetas visuales (opcional)
document.querySelectorAll(".planeta, .sol").forEach(elemento => {
  elemento.addEventListener("click", (e) => {
    const key = elemento.dataset.planeta;
    mostrarInformacionPlaneta(key);
  });
});

// Cerrar panel
cerrar.addEventListener("click", () => {
  panel.classList.remove("active");
  if (planetaActivo) {
    planetaActivo.classList.remove('activo');
    planetaActivo = null;
  }
});

// Cerrar panel al hacer clic fuera
document.addEventListener("click", (e) => {
  if (!panel.contains(e.target) && 
      !e.target.closest('.planeta') && 
      !e.target.closest('.sol') &&
      !e.target.closest('.btn-planeta')) {
    panel.classList.remove("active");
    if (planetaActivo) {
      planetaActivo.classList.remove('activo');
      planetaActivo = null;
    }
  }
});

// Control de pausa/reanudar
btnPausar.addEventListener("click", () => {
  animacionesPausadas = !animacionesPausadas;
  
  if (animacionesPausadas) {
    universo.classList.add('pausado');
    btnPausar.textContent = '▶️ Reanudar';
  } else {
    universo.classList.remove('pausado');
    btnPausar.textContent = '⏸️ Pausar';
  }
});

// Reiniciar vista (solo centrar)
btnReiniciar.addEventListener("click", () => {
  escala = 1;
  valorEscala.textContent = '100%';
  centrarUniverso();
});

// Control de zoom
btnZoomIn.addEventListener("click", () => {
  if (escala < 2) {
    escala += 0.1;
    actualizarVista();
  }
});

btnZoomOut.addEventListener("click", () => {
  if (escala > 0.5) {
    escala -= 0.1;
    actualizarVista();
  }
});

// Zoom con rueda del mouse
universo.addEventListener("wheel", e => {
  e.preventDefault();
  if (e.deltaY < 0 && escala < 2) {
    // Zoom in
    escala += 0.1;
  } else if (e.deltaY > 0 && escala > 0.5) {
    // Zoom out
    escala -= 0.1;
  }
  actualizarVista();
});

// Teclado shortcuts
document.addEventListener("keydown", (e) => {
  switch(e.key) {
    case "Escape":
      panel.classList.remove("active");
      if (planetaActivo) {
        planetaActivo.classList.remove('activo');
        planetaActivo = null;
      }
      break;
    case " ":
      e.preventDefault();
      animacionesPausadas = !animacionesPausadas;
      if (animacionesPausadas) {
        universo.classList.add('pausado');
        btnPausar.textContent = '▶️ Reanudar';
      } else {
        universo.classList.remove('pausado');
        btnPausar.textContent = '⏸️ Pausar';
      }
      break;
    case "r":
    case "R":
      escala = 1;
      valorEscala.textContent = '100%';
      centrarUniverso();
      break;
  }
});

// Inicializar al cargar la página
window.addEventListener("load", inicializar);

// Re-centrar al redimensionar la ventana
window.addEventListener("resize", centrarUniverso);