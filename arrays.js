// ── Задание 1 ─────────────────────────────────────────────
console.log("=== Задание 1 ===");
let arr = [];
arr[0] = "яблоко";
arr[1] = "банан";
arr[2] = "вишня";

console.log(`Элемент с индексом 2: ${arr[2]}`);
console.log(`Количество элементов: ${arr.length}`);

arr.splice(1, 1); // удаляем второй элемент (индекс 1)
console.log("Массив после удаления второго элемента:");
arr.forEach(el => console.log(el));


// ── Задание 2 ─────────────────────────────────────────────
console.log("\n=== Задание 2 ===");
const countries   = ["Россия", "США", "Германия", "Китай"];
const population  = [144_000_000, 331_000_000, 83_000_000, 1_400_000_000];

function printCountries_for(c, p) {
  console.log("-- Цикл for --");
  for (let i = 0; i < c.length; i++) {
    console.log(`${c[i]}: ${p[i]} чел.`);
  }
}

function printCountries_forin(c, p) {
  console.log("-- Цикл for in --");
  for (let i in c) {
    console.log(`${c[i]}: ${p[i]} чел.`);
  }
}

printCountries_for(countries, population);
printCountries_forin(countries, population);


// ── Задание 3 ─────────────────────────────────────────────
console.log("\n=== Задание 3 ===");
let arr3 = ["January", "February", "March", "April", "May", "June"];
let len = arr3.pop();          // удаляет последний элемент и возвращает его
console.log(arr3.join(" "));   // оставшийся массив строкой
console.log(len);              // удалённый элемент


// ── Задание 4 ─────────────────────────────────────────────
console.log("\n=== Задание 4 ===");
let a4 = [1, 2, 3, 4, 5, 6, 7];
let t = a4.slice(0, 3);        // первые 3 элемента
console.log(t);                // [1, 2, 3]


// ── Задание 5 ─────────────────────────────────────────────
console.log("\n=== Задание 5 ===");
let a5 = [1, 2, 3, 4, 5, 6, 7];
let d = a5.splice(1, 3);       // с индекса 1 удалить 3 элемента (2, 3, 4)
console.log(a5);               // [1, 5, 6, 7]


// ── Задание 6 ─────────────────────────────────────────────
console.log("\n=== Задание 6 ===");
let a6 = [1, 2, 3, 4, 5];
a6.reverse();
console.log(a6); // [5, 4, 3, 2, 1]


// ── Задание 7 ─────────────────────────────────────────────
console.log("\n=== Задание 7 ===");
let a7 = ['c', 5, 2, 'b', 3, 1, 4, 'a'];
a7.sort((x, y) => {
  // числа перед буквами, внутри каждой группы — по возрастанию
  const xNum = typeof x === 'number';
  const yNum = typeof y === 'number';
  if (xNum && yNum) return x - y;
  if (xNum) return -1;
  if (yNum) return 1;
  return String(x).localeCompare(String(y));
});
console.log(a7); // [1, 2, 3, 4, 5, 'a', 'b', 'c']


// ── Задание 8 ─────────────────────────────────────────────
console.log("\n=== Задание 8 ===");
let a8 = [1, 2, 3, 4, 5];
console.log(a8.join("+")); // 1+2+3+4+5


// ── Задание 10 ────────────────────────────────────────────
console.log("\n=== Задание 10 ===");
let a10 = Array.from({ length: 8 }, () => Math.floor(Math.random() * 100));
console.log("Исходный массив:", a10);

let minIdx = a10.indexOf(Math.min(...a10));
let maxIdx = a10.indexOf(Math.max(...a10));
[a10[minIdx], a10[maxIdx]] = [a10[maxIdx], a10[minIdx]]; // swap
console.log("После замены min и max:", a10);


// ── Задание 12 ────────────────────────────────────────────
console.log("\n=== Задание 12 ===");
let a12 = [3, -2, 5, 4, -6, 7, -8, 9, -1, 2];
console.log("Исходный:", [...a12]);

for (let i = 0; i < a12.length; i++) {
  if (a12[i] > 0 && i % 2 !== 0) {   // положительный, нечётный индекс
    a12[i] *= 3;
  } else if (a12[i] < 0 && i % 2 === 0) { // отрицательный, чётный индекс
    a12[i] /= 5;
  }
}
console.log("После обработки:", a12);


// ── Задание 15 ────────────────────────────────────────────
console.log("\n=== Задание 15 ===");
const library = {
  "Пушкин":  ["Евгений Онегин", "Руслан и Людмила", "Капитанская дочка"],
  "Есенин":  ["Письмо матери", "Шаганэ ты моя, Шаганэ"],
  "Донцова": ["Маникюр для покойника", "Крутые наследнички"],
  "Толстой": ["Война и мир", "Анна Каренина"],
};

for (let author in library) {
  console.log(`\nАвтор: ${author}`);
  library[author].forEach(book => console.log(`  - ${book}`));
}
