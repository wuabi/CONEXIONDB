const {obtenerPersonas, insertarPersona} = require('./personas');

const btnCargar = document.getElementById('btnCargar');
const tablaPersonas = document.getElementById('tablaPersonas');

const nombre = document.getElementById('nombre');
const edad = document.getElementById('edad');
const telefono = document.getElementById('telefono');
const correo = document.getElementById('correo');
const direccion = document.getElementById('direccion');

const btnGuardar = document.getElementById('btnGuardar');

btnCargar.addEventListener("click", function(){
    cargarPersonas();
})

btnGuardar.addEventListener("click", function(){
    if(nombre.value === "" || edad.value === "" || telefono.value === "" || correo.value === "" || direccion.value === ""){
        alert("Por favor, complete todos los campos");
        return;
    }

    insertarPersona(nombre.value, edad.value, telefono.value, correo.value, direccion.value, function(error, resultados){
        if(error){
            console.log("Error al insertar persona: ", error);
            alert("Error: " + error.message);
            return;
        }
        
        alert("Persona insertada correctamente");
        limpiarCampos();
        cargarPersonas();

    });
});

function limpiarCampos(){
    nombre.value = "";
    edad.value = "";
    telefono.value = "";
    correo.value = "";
    direccion.value = "";
}

function cargarPersonas(){
    //Llamar a la funcion que consulta la BD
    obtenerPersonas(function(error, resultados){
        if(error){
            console.log("Error al obtener personas: ", error);
            return;
        }
        
        tablaPersonas.innerHTML = "";
        resultados.forEach(function(persona){
            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${persona.id}</td>
                <td>${persona.nombre}</td>
                <td>${persona.edad}</td>
                <td>${persona.telefono}</td>
                <td>${persona.correo}</td>
                <td>${persona.direccion}</td>
            `;

            tablaPersonas.appendChild(fila);
        });
    });
}