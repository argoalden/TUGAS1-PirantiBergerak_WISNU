let nim : string ="053363872";
let start : number = parseInt(nim.slice(-2));
let beda : number = parseInt(nim[nim.length-3])+1;
let hasil : number []=[];
for (let i = 0; i<10; i++){
    hasil.push(start+i * beda);
}
console.log(hasil.join(","));
