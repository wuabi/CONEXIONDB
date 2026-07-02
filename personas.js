const conexion = require("./database.js");

function obtenerPersonas(callback){
    //Obtener todos los registros de la tabla
    const consulta = "Select * from personas";

    conexion.query(consulta, function(error, resultados){
        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);
    })
}

function insertarPersona(nombre, edad, telefono, correo, direccion, callback){
    const consulta = "INSERT INTO personas (nombre, edad, telefono, correo, direccion) VALUES (?, ?, ?, ?, ?)";
    const valores = [nombre, edad, telefono, correo, direccion];

    conexion.query(consulta, valores, function(error, resultados){
        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);
    })
}

//Exportar funciones para usarlas desde renderer
module.exports = {obtenerPersonas, insertarPersona};