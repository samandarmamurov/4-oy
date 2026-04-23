// masala
// 1            k sonini n marta chiqaruvchi programma tuzilsin.
// let k = 7;
// let n = 5;

// for (let i = 1; i <= n; i++) {
//     console.log(k);
// }

// ========================================================================================

// 2          1 kg konfetni narxini chiqaruvchi programma tuzilsin.

// let narx = 25000;

// for (let kg = 0.1; kg <= 1; kg = +(kg + 0.1).toFixed(1)) {
//     console.log(kg + " kg → " + (kg * narx).toFixed(2) + " so'm");
// }

// =========================================================================

// 3        . Bunda har bir son o'zining qiymaticha chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi.

// let A = 3, B = 6;

// for (let i = A; i <= B; i++) {
//     for (let j = 1; j <= i; j++) {
//         console.log(i);
//     }
// }

// ==========================================================================================

// 4               Sonning bo’luvchilarini topish;

// let n = 36;

// for (let i = 1; i <= n; i++) {
//     if (n % i === 0) {
//         console.log(i);
//     }
// }

// ===================================================================================

// 5         tub sonni topish
// let n = 17;
// let tub = true;

// for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//         tub = false;
//         break;
//     }
// }

// console.log(tub ? "Tub son" : "Tub son emas");

// ======================================================================

// 6      daftar orqasidagi kabi karra jadvalini chiqarib kelish

// let N = 10;

// for (let i = 1; i <= N; i++) {
//     for (let j = 1; j <= N; j++) {
//         console.log(i + " x " + j + " = " + (i * j));
//     }
// }

// =================================================================

// 7        2 x 2 = 4

let son = 2;
let N = 10;

for (let i = 1; i <= N; i++) {
    console.log(`${son} x ${i} = ${son * i}`);
}