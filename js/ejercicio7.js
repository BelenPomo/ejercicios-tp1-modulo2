/*

7.- Escribe un programa que pida 3 números y escriba en la pantalla el
 mayor de los tres.
Ejemplo: 

input: 15 , 3, 9


Output: El 15 es el número más grande
 */

const numero1= parseInt(prompt("Ingrese el primero numero"))
const numero2= parseInt(prompt("ingrese el segundo numero"))
const numeor3= parseInt(prompt("Ingrese el tercer numero"))

if (numero1>numero2 && numero1>numeor3){
    console.log("El numero mayor es el " + numero1)
}

else if( numero2>numeor3 && numero2>numero1){
    console.log ("El numero mayor es el " + numero2)
}

else if(numeor3>numero2 && numeor3>numero1){

    console.log("El numero mayor es el " + numeor3)
}

