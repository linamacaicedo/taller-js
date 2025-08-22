var nombre = "Lina";
console.log("Nombre inicial:", nombre);

nombre = "María";
console.log("Nombre reasignado:", nombre);

const nombreConst = "Lina";
console.log("Nombre con const:", nombreConst);
nombreConst = "María";

if (false) {
    let edad = 20;
    console.log("Edad dentro del if:", edad);
}

console.log("Edad fuera del if:", edad);

let texto = "Hola";
console.log(typeof texto);

let numero = 25;
console.log(typeof numero);

let booleano = true;
console.log(typeof booleano);

let nulo = null;
console.log(typeof nulo);

let indefinido;
console.log(typeof indefinido);

let persona = {
    nombre: "Lina",
    edad: 20
};
console.log(typeof persona);

let hobbies = ["leer", "dibujar", "viajar"];
console.log(typeof hobbies);

let numero1 = 10;
let numero2 = "5";
console.log(numero1 + numero2);
console.log(numero1 * numero2);

let numToString = String(25);
console.log(typeof numToString);

let strToNum = Number("100");
console.log(typeof strToNum);

let boolVacio = Boolean("");
console.log(boolVacio);

let boolTexto = Boolean("hola");
console.log(boolTexto);

console.log(10 === "10");
console.log(10 == "10");

let numeroCheck = 7;
if (numeroCheck % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}

for (let i = 1; i <= 5; i++) {
    console.log(i);
}

try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("Ocurrió un error, pero todo está bajo control.");
}

function multiplicar(a, b) {
    return a * b;
}
console.log(multiplicar(3, 4));

const multiplicarArrow = (a, b) => a * b;
console.log(multiplicarArrow(5, 6));

const saludar = () => "¡Hola a todos!";
console.log(saludar());

let globalVar = "Soy global";

function ejemploScope() {
    let localVar = "Soy local";
    console.log(globalVar);
    console.log(localVar);
}

ejemploScope();
console.log(globalVar);
console.log(localVar);

let coche = {
    marca: "Toyota",
    mostrarMarca: function() {
        console.log(this.marca);
    }
};
coche.mostrarMarca();

let frutas = ["Manzana", "Banana"];
frutas.push("Naranja");
console.log(frutas);
frutas.pop();
console.log(frutas);

let numeros = [1, 2, 3];
let numerosPorDos = numeros.map(num => num * 2);
console.log(numerosPorDos);
let numerosMayores = numeros.filter(num => num > 1);
console.log(numerosMayores);

frutas.forEach(fruta => console.log(fruta));
let banana = frutas.find(fruta => fruta === "Banana");
console.log(banana);
let indiceManzana = frutas.findIndex(fruta => fruta === "Manzana");
console.log(indiceManzana);

let libro = {
    titulo: "Cien Años de Soledad",
    autor: "Gabriel García Márquez",
    mostrarInfo: function() {
        console.log(this.titulo + " - " + this.autor);
    }
};
libro.mostrarInfo();

class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return "Hola, soy " + this.nombre;
    }
}
let animal = new Animal("Luna");
console.log(animal.saludar());

class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre);
        this.raza = raza;
    }
}
let perro = new Perro("Max", "Labrador");
console.log(perro.saludar());
