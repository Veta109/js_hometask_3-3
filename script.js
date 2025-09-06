do {
    var x = +prompt("Введите число");
    if (isNaN(x)) {
      alert("Ошибка ввода. Попробуйте еще раз");
    }
} while (isNaN(x));

do {
    var n = +prompt("Введите показатель степени");
    if (isNaN(n) || n < 0) {
        alert("Ошибка ввода. Попробуйте еще раз");
      }
} while (isNaN(n) || n < 0);

let res = 1;
for (let i = 0; i < n; i++) {
    res *= x;
}
alert(`${x} в степени ${n} равно ${res}`);