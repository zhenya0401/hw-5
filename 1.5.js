let drink = "Кава"; 

switch (drink) {
  case "Кава":
    console.log("Ви обрали каву ☕");
    break;
  case "Чай":
    console.log("Ви обрали чай 🍵");
    break;
  case "Сік":
    console.log("Ви обрали сік 🧃");
    break;
  default:
    console.log("Невідомий напій");
}


let day = "субота"; 

switch (day) {
  case "понеділок":
  case "вівторок":
  case "середа":
  case "четвер":
  case "пʼятниця":
    console.log("Це робочий день");
    break;
  case "субота":
  case "неділя":
    console.log("Це вихідний день");
    break;
  default:
    console.log("Невірно введений день");
}


let month = 4; 

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Зима ❄️");
    break;
  case 3:
  case 4:
  case 5:
    console.log("Весна 🌸");
    break;
  case 6:
  case 7:
  case 8:
    console.log("Літо ☀️");
    break;
  case 9:
  case 10:
  case 11:
    console.log("Осінь 🍂");
    break;
  default:
    console.log("Невірний номер місяця");
}


let color = "зелений"; 

switch (color) {
  case "червоний":
    console.log("Стоп 🚫");
    break;
  case "жовтий":
    console.log("Чекати ⚠️");
    break;
  case "зелений":
    console.log("Йти ✅");
    break;
  default:
    console.log("Невідомий колір");
}


let a = 10;
let b = 0;
let operator = "/";

switch (operator) {
  case "+":
    console.log(a + b);
    break;
  case "-":
    console.log(a - b);
    break;
  case "*":
    console.log(a * b);
    break;
  case "/":
    if (b === 0) {
      console.log("Помилка: ділення на нуль ❌");
    } else {
      console.log(a / b);
    }
    break;
  default:
    console.log("Невідомий оператор");
}