// ejercicio 1

let nombre;
nombre= "Bianquis";

console.log(nombre);


// ejercicio 2

let numero1
let numero2

numero1=20
numero2=50

console.log("la suma de los numero es:", numero1 + numero2)


// ejercicio 3

let esVerdadero
esVerdadero = true

console.log(esVerdadero)


// ejercicio 4

let ciudad
ciudad = "Buenos Aires"

console.log(ciudad)

ciudad = "Córdoba"

console.log(ciudad)


// ejercicio 5

console.log(typeof nombre)
console.log(typeof numero1)
console.log(typeof esVerdadero)
console.log(typeof ciudad)


// ejercicio 6
let num1
let num2

num1 = prompt("ingrese el primer numero:")
num2 = prompt("ingrese el segundo numero:")

if (numero1 > numero2) {
    console.log("el mayor es:", numero1)
} else if (numero2 > numero1) {
    console.log("el mayor es:", numero2)
} else {
    console.log("son iguales")
}


// ejercicio 7
let edad
edad = 18

if (edad >= 18) {
    console.log("es mayor de edad")
} else {
    console.log("es menor de edad")
}


// ejercicio 8
let dia
dia = "sabado"

if (dia == "sabado" || dia == "domingo") {
    console.log("es fin de semana")
} else {
    console.log("es dia laboral")
}


// ejercicio 9
let a
let b
let operador

a = 10
b = 5
operador = "*"

if (operador == "+") {
    console.log("resultado:", a + b)
} else if (operador == "-") {
    console.log("resultado:", a - b)
} else if (operador == "*") {
    console.log("resultado:", a * b)
} else if (operador == "/") {
    console.log("resultado:", a / b)
} else {
    console.log("operador no valido")
}


// ejercicio 10
function saludar() {
    console.log("hola, mundo")
}
saludar()


// ejercicio 11
function suma(a, b) {
    return a + b
}
console.log(suma(5, 7))


// ejercicio 12
function saludoPersonalizado(nombre) {
    return "hola " + nombre
}
console.log(saludoPersonalizado("bianquis"))


// ejercicio 13
// función normal
function cuadrado(x) {
    return x * x
}
console.log(cuadrado(4))

// función flecha
let cuadradoFlecha = (x) => x * x
console.log(cuadradoFlecha(4))


// ejercicio 14
let frutas
frutas = ["manzana", "pera", "banana", "uva", "kiwi"]

console.log(frutas)


// ejercicio 15
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i])
}


// ejercicio 16
let numeros
numeros = [2, 4, 6, 8, 10]

let sumaTotal
sumaTotal = 0

for (let i = 0; i < numeros.length; i++) {
    sumaTotal = sumaTotal + numeros[i]
}

console.log("la suma total es:", sumaTotal)


// ejercicio 17
let n
n = 5

for (let i = 1; i <= 10; i++) {
    console.log(n + " x " + i + " = " + (n * i))
}


// ejercicio 18
let contador
contador = 1

while (contador <= 10) {
    console.log(contador)
    contador = contador + 1
}


// ejercicio 19
let persona
persona = {
    nombre: "ana",
    edad: 25,
    ciudad: "cordoba"
}

console.log(persona)


// ejercicio 20
console.log("nombre:", persona.nombre)
console.log("edad:", persona.edad)
console.log("ciudad:", persona.ciudad)


// ejercicio 21
let personas
personas = [
    {nombre: "ana", edad: 25},
    {nombre: "juan", edad: 30},
    {nombre: "luisa", edad: 22}
]

for (let i = 0; i < personas.length; i++) {
    console.log(personas[i].nombre)
}


// ejercicio 22
function presentar(p) {
    console.log("hola soy " + p.nombre + " y tengo " + p.edad + " años")
}

presentar({nombre: "bianquis", edad: 17})
