<?php
$connection = mysqli_connect("localhost", "root", "cfp402", "comercio");

$_codigo = $_POST['codigo'];
$_nombre = $_POST['nombre'];
$_marca = $_POST['marca'];
$_categoria = $_POST['categoria'];
$_provedor = $_POST['provedor'];
$_preio_costo = $_POST['precio_costo'];
$_stock = $_POST['stock'];

$consulta1 = "INSERT INTO productoss (codigo, nombre, marca, categoria, provedor, precio_costo, stock) VALUES ('$_codigo', '$_nombre ', '$_marca', '$_categoria', '$_provedor', '$_preio_costo', '$_stock')";
mysqli_query($connection, $consulta1);


$consulta2 = "SELECT * FROM productoss";
$result2 = mysqli_query($connection, $consulta2);

mysqli_close($connection);

echo  "Los datos fueron enviados correctamente";


?>