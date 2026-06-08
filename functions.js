// ── Задание 1 ─────────────────────────────────────────────
// Способ 1: функция сама выводит результат
function diff1(a, b) {
  console.log(`Разность ${a} и ${b} = ${a - b}`);
}

// Способ 2: функция возвращает результат, вывод — снаружи
function diff2(a, b) {
  return a - b;
}

console.log("=== Задание 1 ===");
diff1(10, 4);
console.log(`Разность 10 и 4 = ${diff2(10, 4)}`);


// ── Задание 2 ─────────────────────────────────────────────
// В браузере было бы alert(), в Node.js используем console.log
function checkAge(age) {
  if (age < 18) {
    console.log("Привет, малыш!");
  } else {
    console.log("Здравствуйте, юноша!");
  }
}

console.log("\n=== Задание 2 ===");
checkAge(15);
checkAge(20);


// ── Задание 3 ─────────────────────────────────────────────
function maxOfThree(a, b, c) {
  return Math.max(a, b, c);
}

console.log("\n=== Задание 3 ===");
console.log(`Наибольшее из 3, 7, 5: ${maxOfThree(3, 7, 5)}`);


// ── Задание 4 ─────────────────────────────────────────────
console.log("\n=== Задание 4 ===");
let variable = "Глобальная переменная";
function f() {
  let variable = "Локальная переменная";
  console.log(variable);
}
f();
console.log(variable);


// ── Задание 5 ─────────────────────────────────────────────
// u = (max(x,y) + max(x+y, z)) / (max(0.5, x+z))^2
function calcU(x, y, z) {
  const numerator = Math.max(x, y) + Math.max(x + y, z);
  const denominator = Math.pow(Math.max(0.5, x + z), 2);
  return numerator / denominator;
}

console.log("\n=== Задание 5 ===");
console.log(`u(1, 2, 3) = ${calcU(1, 2, 3)}`);
console.log(`u(0.1, 0.2, 0.3) = ${calcU(0.1, 0.2, 0.3)}`);