// /* =========================
//    ՊԱՐԶ ՖՈՒՆԿՑԻԱՆԵՐ
//    ========================= */

// /* Եռանիշ թիվ է */
// function a(n) {
//   n = Math.abs(n);

//   if (n >= 100 && n <= 999) {
//     return true;
//   }

//   return false;
// }

// /* Շաբաթվա օր */
// function b(n) {
//   let d = "";

//   if (n === 1) { d = "Monday"; }
//   if (n === 2) { d = "Tuesday"; }
//   if (n === 3) { d = "Wednesday"; }
//   if (n === 4) { d = "Thursday"; }
//   if (n === 5) { d = "Friday"; }
//   if (n === 6) { d = "Saturday"; }
//   if (n === 7) { d = "Sunday"; }

//   return d;
// }

// /* Երեք թվերից մեծագույնը */
// function c(a1, b1, c1) {
//   let m = a1;

//   if (b1 > m) { m = b1; }
//   if (c1 > m) { m = c1; }

//   return m;
// }

// /* Երեք թվերից նվազագույնը */
// function d(a1, b1, c1) {
//   let m = a1;

//   if (b1 < m) { m = b1; }
//   if (c1 < m) { m = c1; }

//   return m;
// }

// /* Արժեքի տիպը */
// function e(v) {
//   if (typeof v === "number") { return "number"; }
//   if (typeof v === "string") { return "string"; }
//   if (typeof v === "boolean") { return "boolean"; }
// }

// /* Ֆակտորիալ */
// function f(n) {
//   if (n === 0) {
//     return 1;
//   }

//   return n * f(n - 1);
// }

// /* Զանգվածի մեծագույն թիվ */
// function g(arr, i = 0) {
//   if (i === arr.length - 1) {
//     return arr[i];
//   }

//   let m = g(arr, i + 1);

//   if (arr[i] > m) {
//     return arr[i];
//   }

//   return m;
// }

// /* Բացարձակ տարբերություն */
// function h(a1, b1) {
//   let d = a1 - b1;

//   if (d < 0) {
//     d = d * -1;
//   }

//   return d;
// }

// /* Զանգված է */
// function i(v) {
//   if (typeof v === "object" && Array.isArray(v)) {
//     return true;
//   }

//   return false;
// }

// /* Ամսվա անուն */
// function j(n) {
//   let m = "";

//   if (n === 1) { m = "January"; }
//   if (n === 2) { m = "February"; }
//   if (n === 3) { m = "March"; }
//   if (n === 4) { m = "April"; }
//   if (n === 5) { m = "May"; }
//   if (n === 6) { m = "June"; }
//   if (n === 7) { m = "July"; }
//   if (n === 8) { m = "August"; }
//   if (n === 9) { m = "September"; }
//   if (n === 10) { m = "October"; }
//   if (n === 11) { m = "November"; }
//   if (n === 12) { m = "December"; }

//   return m;
// }

// /* Ֆիբոնաչի */
// function k(n) {
//   if (n === 0) { return 0; }
//   if (n === 1) { return 1; }

//   return k(n - 1) + k(n - 2);
// }

// /* Թվանշանների գումար */
// function l(n) {
//   if (n === 0) {
//     return 0;
//   }

//   return (n % 10) + l(Math.floor(n / 10));
// }

// /* ID-ով էլեմենտ կա */
// function m(id) {
//   if (document.getElementById(id)) {
//     return true;
//   }

//   return false;
// }

// /* Փոխել տեքստը */
// function n(id, t) {
//   let e = document.getElementById(id);

//   if (e) {
//     e.innerText = t;
//   }
// }

// /* Թիվի տեսակ */
// function o(n) {
//   if (n > 0) { return "positive"; }
//   if (n < 0) { return "negative"; }

//   return "zero";
// }

// /* Դրական թվերի գումար */
// function p(arr, i = 0) {
//   if (i === arr.length) {
//     return 0;
//   }

//   if (arr[i] > 0) {
//     return arr[i] + p(arr, i + 1);
//   }

//   return p(arr, i + 1);
// }

// /* String երկարություն */
// function q(v) {
//   if (typeof v === "string") {
//     return v.length;
//   }

//   return 0;
// }

/* Math.floor */
// function r(n) {
//   return Math.floor(n);
// }

/* Class-ով էլեմենտ կա */
// function s(c) {
//   if (document.querySelector("." + c)) {
//     return true;
//   }

//   return false;
// }

/* Զանգվածի գումար */
// function t(arr, i = 0) {
//   if (i === arr.length) {
//     return 0;
//   }

//   return arr[i] + t(arr, i + 1);
// }

/*  */
// function u(n) {
//   let a = 0;
//   let b = 1;
//   let c = 0;

//   while (c < n) {
//     c = a + b;
//     a = b;
//     b = c;
//   }

//   if (c === n || n === 0) {
//     return true;
//   }

//   return false;
// }

/* Boolean է */
// function v(val) {
//   if (typeof val === "boolean") {
//     return true;
//   }

//   return false;
// }
