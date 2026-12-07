const precioRemera = 15000;
const precioPantalon = 30000;
const precioBuzo = 25000;
let total = 0;

function solicitarProducto (mensaje){
    const producto = parseInt(prompt(mensaje));
    return producto;
}

const mensaje = "Bienvenido a nuestra Tienda de Ropa\n\nSelecciona un producto:\n1. Remera - $15000\n2. Pantalón - $30000\n3. Buzo - $25000\n4. Finalizar compra";

function obtenerPrecio(opcion){
    switch (opcion){
        case 1:
            return precioRemera;
        case 2:
            return precioPantalon;
        case 3:
            return precioBuzo;
        default:
            return 0;
    }
}

const calcularSubtotal = (precio,cantidad) => {
    return precio*cantidad;
}

let opcion = solicitarProducto(mensaje);

while (opcion !== 4) {
    if (opcion !== 1 && opcion !== 2 && opcion !== 3) {
        alert("Opción inválida. Seleccione un producto válido.");
    }else{
        let precio = obtenerPrecio(opcion);
        let cantidad = parseInt(prompt("¿Cuántas unidades desea comprar?"));
        if (cantidad>0){
            let subtotal = calcularSubtotal(precio, cantidad);
            total += subtotal;
            alert("Subtotal del producto: $" + subtotal + "\nTotal acumulado: $" + total);
        }else{
            alert("Cantidad inválida")
        }
    }
    opcion = solicitarProducto(mensaje);
}

alert("El total de su compra es: $" + total);
console.log("El total de su compra es: $" + total);