var nombreActual = "";
var precioActual = 0;
var cantidadElegida = 1;

var cantidadProductos = 0;
var totalDinero = 0;
var listaNombres = "";


function actualizarPrecioProducto() {
    var subtotal = precioActual * cantidadElegida;
    document.getElementById("cantidad-elegida").innerText = cantidadElegida;
    document.getElementById("precio-total-producto").innerText = subtotal;
}


function abrirProducto(nombre, precio, descripcion, foto) {
    nombreActual = nombre;
    precioActual = precio;
    cantidadElegida = 1;

    document.getElementById("titulo-modal").innerText = nombre;
    document.getElementById("descripcion-modal").innerText = descripcion;
    document.getElementById("precio-unitario").innerText = precio;
    document.getElementById("imagen-modal").src = foto;

    actualizarPrecioProducto();

    document.getElementById("ventana-producto").style.display = "flex";
}

function cerrarProducto() {
    document.getElementById("ventana-producto").style.display = "none";
}


function sumarCantidad() {
    cantidadElegida = cantidadElegida + 1;
    actualizarPrecioProducto();
}


function restarCantidad() {
    if (cantidadElegida > 1) {
        cantidadElegida = cantidadElegida - 1;
        actualizarPrecioProducto();
    }
}


function agregarAlCarrito() {
    var subtotal = precioActual * cantidadElegida;

    cantidadProductos = cantidadProductos + cantidadElegida;
    totalDinero = totalDinero + subtotal;
    listaNombres = listaNombres + "• " + nombreActual + " x" + cantidadElegida + " ($" + subtotal + ")<br>";

    document.getElementById("contador").innerText = cantidadProductos;
    document.getElementById("lista-carrito").innerHTML = listaNombres;
    document.getElementById("total-carrito").innerText = totalDinero;

    cerrarProducto();
    alert("¡Agregaste " + cantidadElegida + " de " + nombreActual + "!");
}


function abrirCarrito() {
    document.getElementById("ventana-carrito").style.display = "flex";
}

function cerrarCarrito() {
    document.getElementById("ventana-carrito").style.display = "none";
}

function irAPagar() {
    if (cantidadProductos == 0) {
        alert("El carrito está vacío");
    } else {
        window.location.href = "pago.html?cantidad=" + cantidadProductos + "&total=" + totalDinero;
    }
}


function cargarDatosDePago() {
    var parametros = new URLSearchParams(window.location.search);
    var cantidad = parametros.get("cantidad");
    var total = parametros.get("total");

    document.getElementById("cantidad-final").innerText = cantidad;
    document.getElementById("total-final").innerText = total;
}

function confirmarPedido() {
    var nombre = document.getElementById("nombre-cliente").value;
    var direccion = document.getElementById("direccion-cliente").value;
    var telefono = document.getElementById("telefono-cliente").value;

    if (nombre == "" || direccion == "" || telefono == "") {
        alert("Por favor llena todos los datos");
    } else {
        document.getElementById("t-nombre").innerText = nombre;
        document.getElementById("t-direccion").innerText = direccion;
        document.getElementById("t-telefono").innerText = telefono;
        
        document.getElementById("t-cantidad").innerText = document.getElementById("cantidad-final").innerText;
        document.getElementById("t-total").innerText = document.getElementById("total-final").innerText;

        document.getElementById("ticket").style.display = "block";
    }
}