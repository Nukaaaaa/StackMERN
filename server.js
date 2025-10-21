// const express = require('express');
// const cors = require('cors');
// const axios = require('axios');

// const app = express();
// app.use(cors());

// app.get("/api/emojis", async (req,res) => {
//     try{
//         const response = await axios.get("https://emojihub.yurace.pro/api/all");
//         res.json(response.data);
//     } catch (error) {
//         res.status(500).json({error: "Эмодзилер алынбады"});
//     }
// });

// const port = 5000;
// app.listen(port, () =>
//      console.log(`Server is ${port} success running`));


// // Функция, которая возвращает промис
// function situation1() {
//   return new Promise((resolve, reject) => {
//     console.log("Ситуация 1 началась...");

//     setTimeout(() => {
//       // Здесь мы моделируем успешное завершение
//       console.log("Ситуация 1 почти завершена...");
//       resolve("Ситуация 1 выполнена успешно!");
//     }, 1000);
//   });
// }

// function situation2() {
//   return new Promise((resolve, reject) => {
//     console.log("Ситуация 2 началась...");

//     setTimeout(() => {
//       console.log("Ситуация 2 почти завершена...");
//       resolve("Ситуация 2 выполнена успешно!");
//     }, 1500);
//   });
// }

// function situation3() {
//   return new Promise((resolve, reject) => {
//     console.log("Ситуация 3 началась...");

//     setTimeout(() => {
//       console.log("Ситуация 3 почти завершена...");
//       // Здесь моделируем ошибку
//       reject("Ситуация 3 завершилась с ошибкой!");
//     }, 2000);
//   });
// }

// // Последовательный вызов промисов
// console.log("Начинаем выполнение трёх ситуаций...\n");

// situation1()
//   .then((result1) => {
//     console.log(result1); // вывод результата ситуации 1
//     return situation2();  // переходим к следующей ситуации
//   })
//   .then((result2) => {
//     console.log(result2); // вывод результата ситуации 2
//     return situation3();  // переходим к следующей ситуации
//   })
//   .then((result3) => {
//     console.log(result3); // если ситуация 3 успешна
//   })
//   .catch((error) => {
//     console.error("Произошла ошибка:", error); // ловим ошибку любой ситуации
//   })
//   .finally(() => {
//     console.log("\nВыполнение всех ситуаций завершено.");
//   });

// week_2_1

// const numbers = require('./data');


// function printNumbers(arr) {
//     arr.forEach(num => {
//         console.log("Number:" , num);
//     });
// }

// module.exports = printNumbers;













