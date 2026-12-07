let notasIngresadas = 0;
let sumaNotas = 0;
const cantidadNotas = parseInt(prompt("Ingrese la cantidad de notas:"));

while (notasIngresadas < cantidadNotas){
    const nota = parseInt(prompt("Ingrese la nota:"));
    if (nota>=1 && nota<=10){
        notasIngresadas+=1;
        sumaNotas+=nota;
    }else{
        alert("Nota invalida");
    }
}

alert("Cantidad de notas ingresadas: " + notasIngresadas);
alert("Suma notas: " + sumaNotas);

const promedio = sumaNotas / notasIngresadas;

alert("Promedio: " + promedio);

if (promedio>=7){
    alert("Estado: Promocionado");
}else if (promedio>=4 && promedio<7){
    alert("Estado: Aprobado");
}else{
    alert("Estado: Desaprobado");
}
