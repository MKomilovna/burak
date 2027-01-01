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

/* 
Traditional FD => BSSR => EJS
Modern FD => SPA => REACT 
*/
// TASK Q:
// Shunday function yozing, u 2 ta parametrga ega bo'lib
// birinchisi object, ikkinchisi string bo'lsin.
// Agar qabul qilinayotgan ikkinchi string, objectning
// biror bir propertysiga mos kelsa, 'true', aks holda mos kelmasa 'false' qaytarsin.
// MASALAN: hasProperty({ name: "BMW", model: "M3" }, "model"); return true;
// Ushbu misolda, 'model' string, objectning propertysiga mos kelganligi uchun 'true' natijani qaytarmoqda

//TASK Q
function hasProperty(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model")); // true
console.log(hasProperty({ name: "BMW", model: "M3" }, "year"));  // false

// TASK P:
// Parametr sifatida yagona object qabul qiladigan function yozing.
// Qabul qilingan objectni nested array sifatida convert qilib qaytarsin
// MASALAN: objectToArray( {a: 10, b: 20}) return [['a', 10], ['b', 20]]

//TASK P
// function objectToArray(obj: Record<string, unknown>) {
//   const result: [string, unknown][] = [];
//   for (const key in obj) {
//     if (Object.prototype.hasOwnProperty.call(obj, key)) {
//       result.push([key, obj[key]]);
//     }
//   }
//   return result;
// }

// console.log(objectToArray({ a: 28, b: 21 }));

// TASK O:
// Shunday function yozing va u har xil qiymatlardan iborat array qabul qilsin.
// Va array ichidagi sonlar yig'indisini hisoblab chiqgan javobni qaytarsin
// MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]); return 45
// Yuqoridagi misolda array tarkibida faqatgina ikkita yagona son mavjud bular 10 hamda 35
// Qolganlari nested bo'lib yoki type'lari number emas.

// TASK O:
// function calculateSumOfNumbers(arr: unknown[]): number {
//     let sum = 0;
//    for (const item of arr) {
//         if (typeof item === "number") {
//             sum += item;
//         }
//     }
//     return sum;
// }
// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 25])); // 35
// console.log(calculateSumOfNumbers(["5", [2], null]));                  // 0

//TASK N:
//Shunday function yozing, u string qabul qilsin va string palindrom yani togri oqilganda ham, orqasidan oqilganda ham bir hil oqiladigan
//soz ekanligini aniqlab boolean qiymat qaytarsin.
//MASALAN: palindromCheck("dad") return true;  palindromCheck("son") return false;

//TASK N
// function palindromCheck(str: string): boolean {
//     const reversed = str.split("").reverse().join("");
//     return str === reversed;
// }

// console.log(palindromCheck("AZIZA")); // true
// console.log(palindromCheck("friend")); // false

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