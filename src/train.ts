/* Project Standards:
-Logging Standards
-Naming Standards
    function, method,variable => CAMEL
    class => PASCAL
    folder, file => KEBAB
    css => SNAKE
-Error handling
*/

/*
Traditional API
Rest API 
GraphQL API
... */

//TASK N:
//Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan
//soz ekanligini aniqlab boolean qiymat qaytarsin.
//MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

//TASK N
function palindromCheck(str: string): boolean {
    const reversed = str.split("").reverse().join("");
    return str === reversed;
}

console.log(palindromCheck("AZIZA")); // true
console.log(palindromCheck("friend")); // false

// TASK M: 
// Shunday function yozing, u raqamlardan tashkil topgan array qabul qilsin va array ichidagi har bir raqam uchun raqamni ozi va hamda osha raqamni kvadratidan 
// tashkil topgan object hosil qilib, hosil bolgan objectlarni array ichida qaytarsin.
// MASALAN: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, {number: 2, square: 4}, {number: 3, square: 9}];

// TASK M:
// function getSquareNumbers(arr: number[]) {
//   return arr.map((number) => ({ number, square: number * number }));
// }

// console.log(getSquareNumbers([1, 2, 3]));

// TASK L: 
// Shunday function yozing, u string qabul qilsin va string ichidagi hamma sozlarni chappasiga yozib va sozlar ketma-ketligini buzmasdan stringni qaytarsin.
// MASALAN: reverseSentence("we like coding!") return "ew ekil gnidoc";

//TASK L:
// function reverseSentence(str) {
//   return str
//     .replace("!", "")
//     .split(" ")
//     .map((word) => word.split("").reverse().join(""))
//     .join(" ");
// }

// console.log(reverseSentence("money")); //yenom
// console.log(reverseSentence("Mina")); //anim