//  Ejercicio 1: Array de meses
const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

const mostrarMeses = () => {
  console.log("📅 Meses del año:");
  meses.forEach((mes, i) => console.log(`${i + 1}. ${mes}`));
};

mostrarMeses();


//  Ejercicio 2: Ciudades con prompt
const obtenerCiudades = () => {
  const ciudades = [];
  let entrada;

  while ((entrada = prompt("Ingrese una ciudad (Cancelar para terminar)")) !== null) {
    if (entrada.trim()) ciudades.push(entrada.trim());
  }

  return ciudades;
};

const procesarCiudades = ciudades => {
  console.log("🌆 Ciudades ingresadas:", ciudades);
  console.log("Cantidad de ciudades:", ciudades.length);
  console.log("Primera:", ciudades[0]);
  console.log("Tercera:", ciudades[2]);
  console.log("Última:", ciudades[ciudades.length - 1]);

  ciudades.push("París");
  console.log("Se agregó París al final:", ciudades);

  console.log("Segunda posición:", ciudades[1]);
  ciudades[1] = "Barcelona";
  console.log("Segunda posición actualizada:", ciudades[1]);
};

const ciudades = obtenerCiudades();
procesarCiudades(ciudades);


//  Ejercicio 3: Lanzamiento de dados
const lanzarDado = () => Math.floor(Math.random() * 6) + 1;

const simularLanzamientos = () => {
  const apariciones = Array(13).fill(0); // índices del 2 al 12

  for (let i = 0; i < 50; i++) {
    const suma = lanzarDado() + lanzarDado();
    apariciones[suma]++;
  }

  console.log("🎲 Resultados de 50 lanzamientos:");
  apariciones.forEach((cantidad, suma) => {
    if (suma >= 2) console.log(`Suma ${suma}: ${cantidad} veces`);
  });
};

simularLanzamientos();


//  Ejercicio 4: Par o impar
const esParOImpar = num => num % 2 === 0 ? "Es par" : "Es impar";

console.log("🔢 Resultado:", esParOImpar(7)); // Cambiá el número si querés


//  Ejercicio 5: Análisis de cadena
const analizarCadena = cadena => {
  if (cadena === cadena.toUpperCase()) return "Solo mayúsculas";
  if (cadena === cadena.toLowerCase()) return "Solo minúsculas";
  return "Mezcla de ambas";
};

console.log("🧠 Análisis:", analizarCadena("Hola Mundo")); // Probá con otras cadenas


//  Ejercicio 6: Perímetro de rectángulo
const calcularPerimetro = (a, b) => 2 * (a + b);

const ladoA = parseInt(prompt("Ingrese lado A"));
const ladoB = parseInt(prompt("Ingrese lado B"));

console.log(`📐 Perímetro del rectángulo: ${calcularPerimetro(ladoA, ladoB)}`);


//  Ejercicio 7: Tabla de multiplicar
const mostrarTabla = num => {
  console.log(`📊 Tabla del ${num}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
};

const numero = parseInt(prompt("Ingrese un número para la tabla"));
mostrarTabla(numero);