//Calculadora de Índice de Masa Corporal (IMC): Crea una función que calcule el IMC utilizando los parámetros de peso y altura. 
// Usa operadores aritméticos y condicionales para evaluar diferentes rangos de IMC (bajo peso, peso normal, sobrepeso, etc.).

let peso = 77
let altura = 1.80

function calcularIMC(peso, altura) {
   let imc = peso / (altura * altura);
    let imagen = document.getElementById("imagenResultado");
    return imc
}

let imc = calcularIMC(peso, altura);
let imagen = document.getElementById("imagenResultado");

if (imc <= 18.5 ) {
    console.log("Bajo Peso");
    imagen.src = "img/flaco.png";
}

else if (imc > 18.5 && imc <= 24.9 ) {
    console.log("Peso normal o saludable");
    imagen.src = "img/saludable.png";
}

else if (imc > 25 && imc <= 29.9 ) {
    console.log("Sobrepeso");
    imagen.src = "img/sobrepeso.png";
}

else{
    console.log("OBESIDAD!!!!!!");
    imagen.src = "img/obesidad.png";
}


