// Actividad 1: Saludo
function saludar() {
  let nombre = document.getElementById("nombre").value; // leer el valor
  document.getElementById("mensaje").innerText =  "🌟 ¡Hola " + nombre + "! Bienvenido a tu página de programación 🎉";
}

// Actividad 2: Sumar dos números
function sumar() {
  let n1 = document.getElementById("num1").value; // leer número 1
  let n2 = document.getElementById("num2").value; // leer número 2

  let resultado = Number(n1) + Number(n2); // convertir a número y sumar
  document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
