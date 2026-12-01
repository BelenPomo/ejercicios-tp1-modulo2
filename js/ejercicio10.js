/*10.- Escribe un programa que pida un número y nos diga si es 
divisible por 2, 3, 5 o 7 (sólo hay que comprobar si lo es por uno 
de los cuatro)
Ejemplo: 

input: 20


Output: El 20 es divisible por 2.
 */


const numero= parseInt(prompt("Ingrese un numero que sea deivisible en 2. 3, 5, 7"))

if (numero%2 ==0){
    console.log("El numero " + numero + "  es divisible en 2")
}

else if (numero%3 == 0){
    console.log("el numero " + numero + " es divisible en 3")
}

else if (numero%5 ==0){
    console.log("el inmuer "+ numero + " es divisoble en 5")
}

else if (numero%7==0){
    console.log("El numero " + numero + " es divisible en 7")
}

else{
    console.log("El numero " + numero + " no es divible por ningun numero (2, 3, 5 ni 7")
}