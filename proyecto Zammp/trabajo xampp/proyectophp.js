let codigo = prompt("Ingrese el codigo del producto")
let nombre = prompt("Ingrese el nombre del producto")
let marca = prompt("Ingrese el marca del producto ")
let categoria = prompt("Ingrese el categoria del producto ")
let provedor = prompt("Ingrese el provedor del producto ")
let precio_costo = prompt ("Ingrese el precio/costo del producto")
let stock = prompt ("Ingrese el stock del producto")

const iva = 0.21

const ganancia = 0.30


while (precio_costo <=0) {

    let precio_costo = prompt ("Ingrese el precio/costo del producto")

}

while (stock <=0) {

    let stock = prompt ("Ingrese catidad de stock del producto")

}


let precio_publico = precio_costo * iva * ganancia

let inversion_total_lote = precio_costo * stock


alert (" su preio al publico es de: " + precio_publico + " y su inversion_total_lote es de: " + inversion_total_lote )




let producto = {

    codigo: codigo,
    nombre: nombre,
    marca: marca,
    categoria: categoria,
    provedor: provedor,
    precio_costo: precio_costo,
    stock: stock

}


let datos = new FormData();
datos.append ("codigo", producto.codigo)
datos.append ("nombre", producto.nombre)
datos.append ("marca", producto.marca)
datos.append ("categoria", producto.categoria)
datos.append ("provedor", producto.provedor)
datos.append ("precio_costo", producto.precio_costo)
datos.append ("stock", producto.stock)

fetch("proyectophp.php", {
    method: "POST",
    body: datos
})


.then(respuesta => respuesta.text())
.then(mensaje => {
    alert(mensaje); 
});



