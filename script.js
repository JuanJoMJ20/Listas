var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var platos = [
    { id: 1, nombre: "Hamburguesa", precio: 15000 },
    { id: 2, nombre: "Pizza", precio: 7000 },
    { id: 3, nombre: "Perro Caliente", precio: 10000 },
    { id: 4, nombre: "Manzana La Nuestra", precio: 4000 }
];
// Listas para las etapas
var listaParaCocina = []; // Lo que se ve en la columna de Cocina
var listaParaCaja = []; // Lo que se ve en la columna de Caja (solo tras enviar)
function cargarMenu() {
    var contenedor = document.getElementById('menu-disponible');
    if (!contenedor)
        return;
    platos.forEach(function (p) {
        var btn = document.createElement('button');
        btn.innerText = "Pedir ".concat(p.nombre);
        btn.onclick = function () {
            // PASO 1: Al hacer clic, se va DIRECTO a la lista de Cocina
            listaParaCocina.push(p);
            actualizarVistaCocina();
            console.log("Enviado a cocina:", p.nombre);
        };
        contenedor.appendChild(btn);
    });
}
function actualizarVistaCocina() {
    var divCocina = document.getElementById('lista-cocina');
    if (divCocina) {
        divCocina.innerHTML = "";
        listaParaCocina.forEach(function (p, i) {
            var li = document.createElement('li');
            li.innerHTML = "\uD83D\uDD25 <b>Cocinando:</b> ".concat(p.nombre);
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
    listaParaCaja = __spreadArray([], listaParaCocina, true);
    var divCaja = document.getElementById('boleta-detalle');
    if (divCaja) {
        var total = listaParaCaja.reduce(function (acc, p) { return acc + p.precio; }, 0);
        divCaja.innerHTML = "<h3>Cuenta en Caja</h3>";
        listaParaCaja.forEach(function (p) {
            divCaja.innerHTML += "<p>\u2705 ".concat(p.nombre, ": $").concat(p.precio.toFixed(2), "</p>");
        });
        divCaja.innerHTML += "<hr><strong>TOTAL: $".concat(total.toFixed(2), "</strong>");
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
