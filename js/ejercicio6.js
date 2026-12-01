/* Escribe un programa que pida dos números y escriba en la pantalla 
cual es el mayor.
Ejemplo: 

input: 15 , 3


Output: El 15 es el número más grande
 */

const numero1 = parseInt(prompt("ingrese el primer  numero"))
const numero2 = parseInt(prompt("Ingrese el segundo numero"))


if (numero1>numero2){
    console.log("El numero mayor es el " + numero1)
}
else {
    console.log("el numero mayor es el " +  numero2)
}