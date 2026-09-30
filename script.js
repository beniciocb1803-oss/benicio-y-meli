// ==========================================
// Benicio ❤️ Meli
// Script v1.0
// ==========================================

// ---------- Elementos ----------
const btnEntrar = document.getElementById("btnEntrar");
const loginOverlay = document.getElementById("loginOverlay");
const btnLogin = document.getElementById("btnLogin");
const password = document.getElementById("password");
const mensajeError = document.getElementById("mensajeError");

const inicio = document.getElementById("inicio");
const pagina = document.getElementById("pagina");

// ---------- Abrir Login ----------
btnEntrar.addEventListener("click", () => {

    loginOverlay.style.display = "flex";

    password.value = "";
    mensajeError.textContent = "";

    setTimeout(() => {
        password.focus();
    }, 100);

});

// ---------- Entrar con Enter ----------
password.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        validarPassword();
    }

});

// ---------- Botón Entrar ----------
btnLogin.addEventListener("click", validarPassword);

// ---------- Validación ----------
function validarPassword() {

    if (password.value === "ardillita") {

        loginOverlay.style.display = "none";

        inicio.style.display = "none";

        pagina.style.display = "block";

        iniciarContador();

    } else {

        mensajeError.textContent = "Contraseña incorrecta";

        password.value = "";

        password.focus();

    }

}

// ---------- Contador ----------

const fechaInicio = new Date(2026, 4, 30, 0, 0, 0);

let contadorIniciado = false;

function iniciarContador() {

    if (contadorIniciado) return;

    contadorIniciado = true;

    actualizarContador();

    setInterval(actualizarContador, 1000);

}

function actualizarContador() {

    const ahora = new Date();

    let inicio = new Date(fechaInicio);

    let meses = 0;

    while (true) {

        let siguiente = new Date(inicio);

        siguiente.setMonth(siguiente.getMonth() + 1);

        if (siguiente <= ahora) {

            inicio = siguiente;
            meses++;

        } else {

            break;

        }

    }

    let diferencia = ahora - inicio;

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    diferencia %= (1000 * 60 * 60 * 24);

    const horas = Math.floor(diferencia / (1000 * 60 * 60));

    diferencia %= (1000 * 60 * 60);

    const minutos = Math.floor(diferencia / (1000 * 60));

    document.getElementById("meses").textContent = meses;
    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;

}
// ================================
// CARTAS
// ================================

// ================================
// CARTAS
// ================================

const abrirCarta1 = document.getElementById("abrirCarta1");
const modalCarta = document.getElementById("modalCarta");
const cerrarCarta = document.getElementById("cerrarCarta");

if (abrirCarta1) {

    abrirCarta1.addEventListener("click", () => {

        modalCarta.style.display = "flex";

    });

}

if (cerrarCarta) {

    cerrarCarta.addEventListener("click", () => {

        modalCarta.style.display = "none";

    });

}

window.addEventListener("click",(e)=>{

    if(e.target===modalCarta){

        modalCarta.style.display="none";

    }

});
// ================================
// MÚSICA
// ================================

const btnMusica = document.getElementById("btnMusica");
const audioMusica = document.getElementById("audioMusica");

if (btnMusica && audioMusica) {

    btnMusica.addEventListener("click", () => {

        if (audioMusica.paused) {

            audioMusica.play();

            btnMusica.textContent = "⏸ Pausar música";

        } else {

            audioMusica.pause();

            btnMusica.textContent = "▶ Reproducir \"Ciudad Amurallada\"";

        }

    });

}
// ==========================================
// ANIMACIONES AL HACER SCROLL
// ==========================================

const elementosReveal = document.querySelectorAll(".reveal");

function revelarElementos() {

    const alturaVentana = window.innerHeight;

    elementosReveal.forEach((elemento) => {

        const posicion = elemento.getBoundingClientRect().top;

        if (posicion < alturaVentana - 120) {

            elemento.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revelarElementos);

revelarElementos();



// ==========================================
// CORAZÓN SECRETO
// ==========================================

const corazon = document.getElementById("corazonSecreto");
const mensaje = document.getElementById("mensajeSecreto");
const cerrarSecreto = document.getElementById("cerrarSecreto");

let clicksCorazon = 0;

// Lugares donde puede aparecer
const posiciones = [

    {top:"20px", left:"20px"},
    {top:"20px", right:"20px"},
    {bottom:"20px", left:"20px"},
    {bottom:"20px", right:"20px"},
    {top:"50%", left:"15px"},
    {top:"50%", right:"15px"},
    {bottom:"120px", right:"60px"},
    {bottom:"120px", left:"60px"}

];

// Elegir una posición al azar
if(corazon){

    const posicion = posiciones[Math.floor(Math.random()*posiciones.length)];

    corazon.style.top = "";
    corazon.style.bottom = "";
    corazon.style.left = "";
    corazon.style.right = "";

    Object.assign(corazon.style, posicion);

    corazon.addEventListener("click",()=>{

        clicksCorazon++;

        if(clicksCorazon >= 10){

            mensaje.style.display = "flex";

            clicksCorazon = 0;

        }

    });

}

if(cerrarSecreto){

    cerrarSecreto.addEventListener("click",()=>{

        mensaje.style.display = "none";

    });

}