interface Plato {
    id: number;
    nombre: string;
    precio: number;
}

const platos: Plato[] = [
    { id: 1, nombre: "Hamburguesa", precio: 15000 },
    { id: 2, nombre: "Pizza", precio: 7000 },
    { id: 3, nombre: "Perro Caliente", precio: 10000 },
    { id: 4, nombre: "Manzana La Nuestra", precio: 4000 }
];

// Listas para las etapas
let listaParaCocina: Plato[] = []; // Lo que se ve en la columna de Cocina
let listaParaCaja: Plato[] = [];    // Lo que se ve en la columna de Caja (solo tras enviar)

function cargarMenu() {
    const contenedor = document.getElementById('menu-disponible');
    if (!contenedor) return;

    platos.forEach(p => {
        const btn = document.createElement('button');
        btn.innerText = `Pedir ${p.nombre}`;
        
        btn.onclick = () => {
            // PASO 1: Al hacer clic, se va DIRECTO a la lista de Cocina
            listaParaCocina.push(p);
            actualizarVistaCocina();
            console.log("Enviado a cocina:", p.nombre);
        };
        contenedor.appendChild(btn);
    });
}

function actualizarVistaCocina() {
    const divCocina = document.getElementById('lista-cocina');
    if (divCocina) {
        divCocina.innerHTML = "";
        listaParaCocina.forEach((p, i) => {
            const li = document.createElement('li');
            li.innerHTML = `🔥 <b>Cocinando:</b> ${p.nombre}`;
            divCocina.appendChild(li);
        });
    }
}

// PASO 2: Al darle al botón "Enviar Pedido", lo de cocina pasa a la Caja
function enviarACaja() {
    if (listaParaCocina.length === 0) {
        alert("No hay nada en cocina para enviar a caja.");
        return;
    }

    // Pasamos todo lo que está en cocina a la lista de la caja
    listaParaCaja = [...listaParaCocina]; 
    
    const divCaja = document.getElementById('boleta-detalle');
    if (divCaja) {
        const total = listaParaCaja.reduce((acc, p) => acc + p.precio, 0);
        divCaja.innerHTML = `<h3>Cuenta en Caja</h3>`;
        listaParaCaja.forEach(p => {
            divCaja.innerHTML += `<p>✅ ${p.nombre}: $${p.precio.toFixed(2)}</p>`;
        });
        divCaja.innerHTML += `<hr><strong>TOTAL: $${total.toFixed(2)}</strong>`;
    }
    
    alert("¡Pedido enviado a Caja para facturación!");
}

function pagar() {
    if (listaParaCaja.length === 0) {
        alert("Primero envía el pedido a caja.");
        return;
    }
    alert("Proceso Finalizado. ¡Gracias!");
    location.reload(); // Reinicia todo para un nuevo cliente
}

window.onload = cargarMenu;