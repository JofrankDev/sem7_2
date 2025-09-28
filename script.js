const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const musicaFondo = new Audio("ost.mp3"); // ruta de tu archivo
musicaFondo.loop = true;   // para que se repita
musicaFondo.volume = 0.5;  // volumen (0 a 1)
const enemigo = {
    x: 50,
    y: 50,
    radius: 15,
    color: '#e74c3c',
    velocidad: 1.5
};

const jugador = {
    x: 200,
    y: 200,
    radius: 15,
    color: '#2ecc71'
};

document.addEventListener("click", () => {
    musicaFondo.play();
}, { once: true }); // solo la primera vez
// Detectar movimiento del mouse
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    jugador.x = e.clientX - rect.left;
    jugador.y = e.clientY - rect.top;
});

// Movimiento IA: acercar enemigo a destino
function moverIA(entidad, destino) {
    const dx = destino.x - entidad.x;
    const dy = destino.y - entidad.y;
    const distancia = Math.sqrt(dx * dx + dy * dy);

    if (distancia > 1) {
        entidad.x += (dx / distancia) * entidad.velocidad;
        entidad.y += (dy / distancia) * entidad.velocidad;
    }
}

// Verificar colisión entre círculos
function hayColision(c1, c2) {
    const dx = c2.x - c1.x;
    const dy = c2.y - c1.y;
    const distancia = Math.sqrt(dx * dx + dy * dy);
    return distancia < c1.radius + c2.radius;
}

function dibujarCirculo(objeto) {
    ctx.beginPath();
    ctx.arc(objeto.x, objeto.y, objeto.radius, 0, Math.PI * 2);
    ctx.fillStyle = objeto.color;
    ctx.fill();
    ctx.closePath();
}

function actualizar() {
    moverIA(enemigo, jugador);

    if (hayColision(enemigo, jugador)) {
        enemigo.color = '#f1c40f'; // cambia a amarillo si hay colisión
    } else {
        enemigo.color = '#e74c3c'; // vuelve a rojo si no hay colisión
    }
}

function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar jugador
    dibujarCirculo(jugador);

    // Dibujar enemigo
    dibujarCirculo(enemigo);
}

function loop() {
    actualizar();
    dibujar();
    requestAnimationFrame(loop);
}

loop();
