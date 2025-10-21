// squareNumbers.js
const numbers = require('./data.js');
const printNumbers = require('./server.js');

// Функция для возведения в квадрат и вывода
function printSquares(arr) {
  arr.forEach(num => {
    console.log("Квадрат числа", num, "=", num * num);
  });
}

// Сначала можем вывести числа
console.log("Вывод чисел через функцию из printNumbers.js:");
printNumbers(numbers);

// Потом квадраты
console.log("\nКвадраты чисел:");
printSquares(numbers);
