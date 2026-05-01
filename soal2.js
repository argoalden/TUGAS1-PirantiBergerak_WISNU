"use strict";
let nim = "053363872";
let start = parseInt(nim.slice(-2));
let beda = parseInt(nim[nim.length - 3]) + 1;
let hasil = [];
for (let i = 0; i < 10; i++) {
    hasil.push(start + i * beda);
}
console.log(hasil.join(","));
