
var cantidad = parseInt(prompt("Ingrese cantidad de palabras:"));

let list = [];

for (let i = 0; i < cantidad; i++) {
    let numero = i + 1;
    let palabra = prompt("Ingrese palabra número " + numero + ":");
    list.push(palabra);
}

const contarVocales = (palabra) => {
    const vocales = "aáeéiíoóuú";
    let cantidadVocales = 0;

    for (const letra of palabra) {
        if (vocales.includes(letra.toLowerCase())) {
            cantidadVocales++;
        }
    }
    return cantidadVocales;
};

const palabraNueva = list.join(" ");

const totalVocales = contarVocales(palabraNueva);

console.log("La cantidad total de vocales es: " + totalVocales);
document.getElementById("resultado").innerHTML =
    "La cantidad total de vocales es: " + totalVocales;
