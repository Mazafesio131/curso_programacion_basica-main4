let nombre = prompt("Por favor, ingresa tu nombre:");
console.log("Has ingresado:", nombre);

let edad = Number(prompt("Por favor, ingresa tu edad:"));
console.log("has ingresado:", edad);

let altura = parseFloat(prompt("Por favor, ingresa tu altura:"));
altura = parseFloat(altura.toFixed(2));
console.log("has ingresado:", altura);

if (edad >= 1){
    console.log("eres menor de edad")
}

else if (edad == 18){
    console.log("cumpliste la mayoria de edad")
}

else if (edad >= 19){
    console.log("eres mayor de edad")
}

else {
    console.log("dato no valido")
}