
// (1)---

// let count = 0;
// let num = 1;

// while (count < 10) {
//     if (num % 2 === 0) {
//         console.log(num);
//         count++;
//     }
//     num++;
// }

// (2)---

// let a = 0;
// let b = 1;

// console.log(a); 
// console.log(b); 

// for (let i = 2; i <= 15; i++) 
//     {
//     let next = a + b;
//     console.log(next);
//     a = b;
//     b = next;
// }
// (3)---
// let value = 2;

// for (let i = 1; i <= 10; i++)
//      {
//     console.log(value);
//     value *= 2; 
// }
// (4)---
// let numbers = [10, 22, 87, 9, 43, 16];
// let max = numbers[0];

// for (let i = 1; i < numbers.length; i++) {
//     if (numbers[i] > max) {
//         max = numbers[i];
//     }
// }

// console.log("Largest number is:", max);
// (5)---
// let size = 4;

// for (let i = 0; i < size; i++) {
//     let row = "";
//     for (let j = 0; j < size; j++) {
//         row += "*";
//     }
//     console.log(row);
// }
// (6)---

// let num = 41;
// let prime = true;

// for (let i = 2; i < num; i++) {
//     if (num % i === 0) {
//         prime = false;
//         break;
//     }
// }
// console.log(prime ? "Prime" : "Not Prime");  
// output is Prime---------

// (7)---
// let num = 123;
// let sum = 0;

// let digits = num.toString();

// for (let i = 0; i < digits.length; i++) {
//     sum += Number(digits[i]);
// }

// console.log("Sum of digits:", sum);

// // (8)---
// function reverseString(str) {
//     return str.split('').reverse().join('');
// }

// // تجربة
// let original = "welcome";
// let reversed = reverseString(original);

// console.log("Original:", original);
// console.log("Reversed:", reversed);

// // (9)---
// function countVowels(str) {
//     const vowels = ['a', 'e', 'i', 'o', 'u'];
//     let count = 0;

//     for (let char of str.toLowerCase()) {
//         if (vowels.includes(char)) {
//             count++;
//         }
//     }
//     return count;
// }
// let input = "welcome";
// let result = countVowels(input);

// console.log(` "${input}": ${result}`);

// // (10)---
// function sumEvenNumbers(limit) {
//     let sum = 0;
//     for (let i = 2; i <= limit; i += 2) {
//         sum += i;
//     }
//     return sum;
// }
// let max = 100;
// console.log(`from 1 to ${max} is: ${sumEvenNumbers(max)}`);

// // (11)---
// function factorial(n) {
//     if (n < 0) return " ";
//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }

// let number = 5;
// console.log(`the factorial number ${number}is: ${factorial(number)}`);

// // (12)---

// let numbers = [60, 22, 4, 18, 53, 9,37];


// numbers.sort(function(a, b) {
//     return a - b;
// });

// console.log("array of integers in ascending :", numbers);