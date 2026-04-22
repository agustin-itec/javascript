let nombre = prompt('Ingrese su nombre por favor: ')
let edad = parseInt(prompt('Ingrese su edad por favor: '))
let contraseña = prompt('Ingrese su contraseña: ')

if (!nombre){
    console.log('Error: el nombre no puede estar vacío.');
} else if (edad < 18){
    console.log('Acceso denegado');
} else if (!contraseña || contraseña.length < 6){
    console.log('contraseña inválida');
} else{
    console.log("Hola, " + nombre);
    let nuevaEdad = edad + 10
    console.log("En 10 años tendrá " + nuevaEdad);

    console.log('Nombre: ' + nombre + '| Edad: ' + edad + '| Contraseña: ' + contraseña);
}

