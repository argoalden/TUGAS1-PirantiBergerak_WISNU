"use strict";
let nim = "053363872";
let batas = parseInt(nim.slice(-2)) + 10;
function isPrima(n) {
    if (n < 2)
        return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0)
            return false;
    }
    return true;
}
let prima = [];
for (let i = 1; i <= batas; i++) {
    if (isPrima(i)) {
        prima.push(i);
    }
}
console.log(prima.join(","));
