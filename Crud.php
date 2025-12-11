<?php
include_once "Conexion.php";

class Crud{
    public static function listarAutores(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $sql = "SELECT * FROM AUTORES";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode($resultado->fetchAll(PDO::FETCH_ASSOC));
    }

    public static function buscarAutor(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $cedula = $_GET['cedula'];
        $sql = "SELECT * FROM AUTORES WHERE cedula = '$cedula'";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode($resultado->fetchAll(PDO::FETCH_ASSOC));
    }
    
    public static function insertarAutor(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $cedula = $_POST['cedula'];
        $nombre = $_POST['nombre'];
        $apellido = $_POST['apellido'];

        $sql = "INSERT INTO AUTORES (cedula, nombre, apellido) VALUES ('$cedula', '$nombre', '$apellido')";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Autor insertado");
    }

    public static function editarAutor(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        parse_str(file_get_contents("php://input"), $datos);
        $cedula = $datos['cedula'];
        $nombre = $datos['nombre'];
        $apellido = $datos['apellido'];

        $sql = "UPDATE AUTORES SET nombre='$nombre', apellido='$apellido' WHERE cedula='$cedula' ";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Autor editado");
    }

    public static function eliminarAutor(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $cedula = $_GET['cedula'];

        $sql = "DELETE FROM AUTORES WHERE cedula = '$cedula'";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Autor eliminado");
    }

    // ==================== MÉTODOS PARA LIBROS ====================
    
    public static function listarLibros(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $sql = "SELECT * FROM LIBROS";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode($resultado->fetchAll(PDO::FETCH_ASSOC));
    }

    public static function buscarLibro(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $id = $_GET['id'];
        $sql = "SELECT * FROM LIBROS WHERE id = '$id'";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode($resultado->fetchAll(PDO::FETCH_ASSOC));
    }
    
    public static function insertarLibro(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $nombre = $_POST['nombre'];
        $anio = $_POST['anio'];
        $ced_autor = $_POST['ced_autor'];

        $sql = "INSERT INTO LIBROS (nombre, anio, ced_autor) VALUES ('$nombre', '$anio', '$ced_autor')";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Libro insertado");
    }

    public static function editarLibro(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        parse_str(file_get_contents("php://input"), $datos);
        $id = $datos['id'];
        $nombre = $datos['nombre'];
        $anio = $datos['anio'];
        $ced_autor = $datos['ced_autor'];

        $sql = "UPDATE LIBROS SET nombre='$nombre', anio='$anio', ced_autor='$ced_autor' WHERE id='$id' ";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Libro editado");
    }

    public static function eliminarLibro(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $id = $_GET['id'];

        $sql = "DELETE FROM LIBROS WHERE id = '$id'";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();

        echo json_encode("Libro eliminado");
    }

    public static function cargarAutores(){
        $conexion = new Conexion();
        $conectar = $conexion->conectar();

        $sql = "SELECT cedula, nombre, apellido FROM AUTORES";
        $resultado = $conectar->prepare($sql);
        $resultado->execute();
        
        echo json_encode($resultado->fetchAll(PDO::FETCH_ASSOC));
    }
}

// Detectar qué tipo de petición es
$metodo = $_SERVER['REQUEST_METHOD'];
$tabla = isset($_GET['tabla']) ? $_GET['tabla'] : 'autores';

// PARA AUTORES
if($tabla == 'autores'){
    if($metodo == 'GET'){
        if(isset($_GET['cedula'])){
            Crud::buscarAutor();
        } else {
            Crud::listarAutores();
        }
    } 
    elseif($metodo == 'POST'){
        Crud::insertarAutor();
    } 
    elseif($metodo == 'PUT'){
        Crud::editarAutor();
    } 
    elseif($metodo == 'DELETE'){
        Crud::eliminarAutor();
    }
}

// PARA LIBROS
elseif($tabla == 'libros'){
    if($metodo == 'GET'){
        if(isset($_GET['accion']) && $_GET['accion'] == 'combo'){
            Crud::cargarAutores();
        } elseif(isset($_GET['id'])){
            Crud::buscarLibro();
        } else {
            Crud::listarLibros();
        }
    } 
    elseif($metodo == 'POST'){
        Crud::insertarLibro();
    } 
    elseif($metodo == 'PUT'){
        Crud::editarLibro();
    } 
    elseif($metodo == 'DELETE'){
        Crud::eliminarLibro();
    }
}
?>
