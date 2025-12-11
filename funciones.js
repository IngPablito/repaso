// ================================================================
// PATRON BÁSICO: fetch('archivo.php')
//                .then(res => res.json())
//                .then(datos => hacer algo)
// ================================================================

// ==================== CRUD AUTORES ============================

// INSERTAR AUTOR
function guardarAutor() {
    var cedula = document.getElementById('autCedula').value;
    var nombre = document.getElementById('autNombre').value;
    var apellido = document.getElementById('autApellido').value;

    if (cedula == '' || nombre == '' || apellido == '') {
        alert('Llena todos los campos');
        return;
    }

    // FormData = crear objeto para enviar datos tipo formulario
    var formData = new FormData();
    formData.append('cedula', cedula);
    formData.append('nombre', nombre);
    formData.append('apellido', apellido);

    // POST para insertar
    fetch('Crud.php?tabla=autores', {
        method: 'POST',
        body: formData
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        limpiarFormulario();
        listarAutores();
    });
}

// LISTAR AUTORES
function listarAutores() {
    // GET sin parámetros = listar todos
    fetch('Crud.php?tabla=autores')
    .then(function(res) { return res.json(); })
    .then(function(autores) {
        var tbody = document.querySelector('#tablaAutores tbody');
        tbody.innerHTML = ''; // Limpiar tabla

        // Recorrer cada autor
        for (var i = 0; i < autores.length; i++) {
            var autor = autores[i];
            var fila = document.createElement('tr');
            
            // Crear HTML de la fila
            fila.innerHTML = 
                '<td>' + autor.cedula + '</td>' +
                '<td>' + autor.nombre + '</td>' +
                '<td>' + autor.apellido + '</td>' +
                '<td>' +
                    '<button onclick="cargarAutor(\'' + autor.cedula + '\',\'' + autor.nombre + '\',\'' + autor.apellido + '\')">Editar</button> ' +
                    '<button onclick="eliminarAutor(\'' + autor.cedula + '\')">Eliminar</button>' +
                '</td>';
            
            tbody.appendChild(fila); // Agregar fila a tabla
        }
    });
}

// BUSCAR AUTOR POR CÉDULA
function buscarAutor() {
    var cedula = document.getElementById('autBuscar').value;

    if (cedula == '') {
        alert('Escribe una cédula');
        return;
    }

    // GET con parámetro = buscar específico
    fetch('Crud.php?tabla=autores&cedula=' + cedula)
    .then(function(res) { return res.json(); })
    .then(function(autores) {
        var tbody = document.querySelector('#tablaAutores tbody');
        tbody.innerHTML = '';

        if (autores.length > 0) {
            for (var i = 0; i < autores.length; i++) {
                var autor = autores[i];
                var fila = document.createElement('tr');
                fila.innerHTML = 
                    '<td>' + autor.cedula + '</td>' +
                    '<td>' + autor.nombre + '</td>' +
                    '<td>' + autor.apellido + '</td>' +
                    '<td>' +
                        '<button onclick="cargarAutor(\'' + autor.cedula + '\',\'' + autor.nombre + '\',\'' + autor.apellido + '\')">Editar</button> ' +
                        '<button onclick="eliminarAutor(\'' + autor.cedula + '\')">Eliminar</button>' +
                    '</td>';
                tbody.appendChild(fila);
            }
        } else {
            alert('No se encontró');
        }
    });
}

// CARGAR DATOS EN FORMULARIO PARA EDITAR
function cargarAutor(cedula, nombre, apellido) {
    document.getElementById('autCedula').value = cedula;
    document.getElementById('autNombre').value = nombre;
    document.getElementById('autApellido').value = apellido;

    // Cambiar botón a "Actualizar"
    var boton = document.querySelector('button[onclick="guardarAutor()"]');
    boton.textContent = 'Actualizar';
    boton.setAttribute('onclick', 'actualizarAutor()');
}

// ACTUALIZAR AUTOR
function actualizarAutor() {
    var cedula = document.getElementById('autCedula').value;
    var nombre = document.getElementById('autNombre').value;
    var apellido = document.getElementById('autApellido').value;

    if (cedula == '' || nombre == '' || apellido == '') {
        alert('Llena todos los campos');
        return;
    }

    // PUT requiere datos en formato: campo=valor&campo2=valor2
    var datos = 'cedula=' + cedula + '&nombre=' + nombre + '&apellido=' + apellido;

    fetch('Crud.php?tabla=autores', {
        method: 'PUT',
        body: datos
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        limpiarFormulario();
        listarAutores();
        
        // Restaurar botón a "Guardar"
        var boton = document.querySelector('button[onclick="actualizarAutor()"]');
        boton.textContent = 'Guardar';
        boton.setAttribute('onclick', 'guardarAutor()');
    });
}

// ELIMINAR AUTOR
function eliminarAutor(cedula) {
    if (!confirm('¿Seguro que quieres eliminar?')) {
        return;
    }

    // DELETE con parámetro
    fetch('Crud.php?tabla=autores&cedula=' + cedula, {
        method: 'DELETE'
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        listarAutores();
    });
}

// LIMPIAR FORMULARIO
function limpiarFormulario() {
    document.getElementById('autCedula').value = '';
    document.getElementById('autNombre').value = '';
    document.getElementById('autApellido').value = '';
}

// ==================== CRUD LIBROS ============================

// CARGAR COMBO DE AUTORES
function cargarComboAutores() {
    // Pedir lista de autores
    fetch('Crud.php?tabla=libros&accion=combo')
    .then(function(res) { return res.json(); })
    .then(function(autores) {
        var combo = document.getElementById('libAutor');
        combo.innerHTML = '<option value="">Selecciona un autor</option>';
        
        // Llenar opciones del combo
        for (var i = 0; i < autores.length; i++) {
            var autor = autores[i];
            var opcion = document.createElement('option');
            opcion.value = autor.cedula; // Valor = cédula
            opcion.text = autor.nombre + ' ' + autor.apellido; // Texto visible
            combo.appendChild(opcion);
        }
    });
}

// INSERTAR LIBRO
function guardarLibro() {
    var nombre = document.getElementById('libNombre').value;
    var anio = document.getElementById('libAnio').value;
    var ced_autor = document.getElementById('libAutor').value;

    if (nombre == '' || anio == '' || ced_autor == '') {
        alert('Llena todos los campos y selecciona un autor');
        return;
    }

    var formData = new FormData();
    formData.append('nombre', nombre);
    formData.append('anio', anio);
    formData.append('ced_autor', ced_autor);

    fetch('Crud.php?tabla=libros', {
        method: 'POST',
        body: formData
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        limpiarFormularioLibro();
        listarLibros();
    });
}

// LISTAR LIBROS
function listarLibros() {
    fetch('Crud.php?tabla=libros')
    .then(function(res) { return res.json(); })
    .then(function(libros) {
        var tbody = document.querySelector('#tablaLibros tbody');
        tbody.innerHTML = '';

        for (var i = 0; i < libros.length; i++) {
            var libro = libros[i];
            var fila = document.createElement('tr');
            fila.innerHTML = 
                '<td>' + libro.id + '</td>' +
                '<td>' + libro.nombre + '</td>' +
                '<td>' + libro.anio + '</td>' +
                '<td>' + libro.ced_autor + '</td>' +
                '<td>' +
                    '<button onclick="cargarLibro(' + libro.id + ',\'' + libro.nombre + '\',\'' + libro.anio + '\',\'' + libro.ced_autor + '\')">Editar</button> ' +
                    '<button onclick="eliminarLibro(' + libro.id + ')">Eliminar</button>' +
                '</td>';
            tbody.appendChild(fila);
        }
    });
}

// BUSCAR LIBRO POR ID
function buscarLibro() {
    var id = document.getElementById('libBuscar').value;

    if (id == '') {
        alert('Escribe un ID');
        return;
    }

    fetch('Crud.php?tabla=libros&id=' + id)
    .then(function(res) { return res.json(); })
    .then(function(libros) {
        var tbody = document.querySelector('#tablaLibros tbody');
        tbody.innerHTML = '';

        if (libros.length > 0) {
            for (var i = 0; i < libros.length; i++) {
                var libro = libros[i];
                var fila = document.createElement('tr');
                fila.innerHTML = 
                    '<td>' + libro.id + '</td>' +
                    '<td>' + libro.nombre + '</td>' +
                    '<td>' + libro.anio + '</td>' +
                    '<td>' + libro.ced_autor + '</td>' +
                    '<td>' +
                        '<button onclick="cargarLibro(' + libro.id + ',\'' + libro.nombre + '\',\'' + libro.anio + '\',\'' + libro.ced_autor + '\')">Editar</button> ' +
                        '<button onclick="eliminarLibro(' + libro.id + ')">Eliminar</button>' +
                    '</td>';
                tbody.appendChild(fila);
            }
        } else {
            alert('No se encontró');
        }
    });
}

// CARGAR LIBRO EN FORMULARIO
function cargarLibro(id, nombre, anio, ced_autor) {
    // Guardar ID en atributo data-id (porque no hay input visible)
    document.getElementById('libNombre').setAttribute('data-id', id);
    document.getElementById('libNombre').value = nombre;
    document.getElementById('libAnio').value = anio;
    document.getElementById('libAutor').value = ced_autor;

    var boton = document.querySelector('button[onclick="guardarLibro()"]');
    boton.textContent = 'Actualizar';
    boton.setAttribute('onclick', 'actualizarLibro()');
}

// ACTUALIZAR LIBRO
function actualizarLibro() {
    var id = document.getElementById('libNombre').getAttribute('data-id');
    var nombre = document.getElementById('libNombre').value;
    var anio = document.getElementById('libAnio').value;
    var ced_autor = document.getElementById('libAutor').value;

    if (nombre == '' || anio == '' || ced_autor == '') {
        alert('Llena todos los campos');
        return;
    }

    var datos = 'id=' + id + '&nombre=' + nombre + '&anio=' + anio + '&ced_autor=' + ced_autor;

    fetch('Crud.php?tabla=libros', {
        method: 'PUT',
        body: datos
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        limpiarFormularioLibro();
        listarLibros();
        
        var boton = document.querySelector('button[onclick="actualizarLibro()"]');
        boton.textContent = 'Guardar';
        boton.setAttribute('onclick', 'guardarLibro()');
    });
}

// ELIMINAR LIBRO
function eliminarLibro(id) {
    if (!confirm('¿Seguro que quieres eliminar?')) {
        return;
    }

    fetch('Crud.php?tabla=libros&id=' + id, {
        method: 'DELETE'
    })
    .then(function(res) { return res.json(); })
    .then(function(msg) {
        alert(msg);
        listarLibros();
    });
}

// LIMPIAR FORMULARIO LIBRO
function limpiarFormularioLibro() {
    document.getElementById('libNombre').removeAttribute('data-id');
    document.getElementById('libNombre').value = '';
    document.getElementById('libAnio').value = '';
    document.getElementById('libAutor').value = '';
}

// ==================== CARGAR AL INICIO ============================
window.onload = function() {
    listarAutores();      // Cargar tabla de autores
    cargarComboAutores(); // Llenar combo con autores
    listarLibros();       // Cargar tabla de libros
};
