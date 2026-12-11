const diaSemana = "viernes";
console.log(`El dia de hoy es: ${diaSemana}.`);

switch (diaSemana){
    case "lunes":
        console.log("inicio de la semana");
        break
    case "martes":
        console.log("segundo dia de la semana");
    case "miercoles":
        console.log("tercer dia de la semana");
        break
    case "jueves":
        console.log("¡felis jueves!");
        break
    case "viernes":
        console.log("se termina el horario de clases semanal");
        break
    case "sabado":
        console.log("inicio de fin de semana");
        break
    case "domingo":
        console.log("fin de semana")
        break
    default:
        console.log("dia no valido")

}