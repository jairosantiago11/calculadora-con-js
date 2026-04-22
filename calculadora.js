// ---- Variables de estado ----
var num1 = '';
var operacion = '';
var num2 = '';


// ---- Actualiza la pantalla ----
function actualizarPantalla() {
  document.getElementById('inputNum1').textContent = num1 || '0';
  document.getElementById('inputOperation').textContent = operacion;
  document.getElementById('inputNum2').textContent = num2;
  document.getElementById('resultado').textContent = '';
}


// ---- Agrega un número a num1 o num2 ----
function agregarNumero(n) {
  if (operacion === '') {
    num1 = num1 + n;
  } else {
    num2 = num2 + n;
  }
  actualizarPantalla();
}


// ---- Guarda el operador elegido ----
function elegirOperacion(op) {
  if (num1 === '') return;
  operacion = op;
  actualizarPantalla();
}


// ---- Calcula el resultado ----
function calcular() {
  if (num1 === '' || operacion === '' || num2 === '') return;

  var n1 = parseFloat(num1);
  var n2 = parseFloat(num2);
  var res = 0;

  if (operacion === '+') res = n1 + n2;
  if (operacion === '-') res = n1 - n2;
  if (operacion === '*') res = n1 * n2;
  if (operacion === '/') res = n1 / n2;

  document.getElementById('resultado').textContent = res;
}


// ---- Limpia todo ----
function limpiar() {
  num1 = '';
  operacion = '';
  num2 = '';
  actualizarPantalla();
}