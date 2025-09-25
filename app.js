                //   Chapter no 35 to 38.
// 1.
// function showDateTime() {
//   console.log("Current Date & Time:", new Date());
// }
// showDateTime(); 

// 2.    
// function greetUser(firstName,lastName) {
//     console.log("Hello" + firstName + " " + lastName + "!");
// }
// greetUser("John","Doe");      

// 3.
// function addNumbers(a, b) {
//   return a + b;
// }
// console.log("Sum:", addNumbers(5, 7));

// 4.
// function calculator(num1, num2, operator) {
//   switch (operator) {
//     case "+": return num1 + num2;
//     case "-": return num1 - num2;
//     case "*": return num1 * num2;
//     case "/": return num1 / num2;
//     default: return "Invalid operator";
//   }
// }
// console.log("Calculator:", calculator(10, 2, "*"));

// 5. 
// function square(num) {
//   return num * num;
// }
// console.log("Square:", square(6));

// 6. 
// function factorial(n) {
//   if (n === 0) return 1;
//   return n * factorial(n - 1);
// }
// console.log("Factorial:", factorial(5));

// 7. 
// function displayCounting(start, end) {
//   for (let i = start; i <= end; i++) {
//     console.log(i);
//   }
// }
// displayCounting(1, 5);

// 8.
// function calculateHypotenuse(base, perpendicular) {
//   function calculateSquare(num) {
//     return num * num;
//   }
//   return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
// }
// console.log("Hypotenuse:", calculateHypotenuse(3, 4));

// 9. 
// function areaRectangle(width, height) {
//   return width * height;
// }
// console.log("Area (values):", areaRectangle(5, 6));
// let w = 7, h = 8;
// console.log("Area (variables):", areaRectangle(w, h));

// 10. 
// function isPalindrome(str) {
//   str = str.toLowerCase();
//   return str === str.split("").reverse().join("");
// }
// console.log("Palindrome (madam):", isPalindrome("madam"));

// 11. 
// function capitalizeWords(str) {
//   return str.replace(/\b\w/g, char => char.toUpperCase());
// }
// console.log("Capitalize:", capitalizeWords("the quick brown fox"));

// // 12. 
// function longestWord(str) {
//   let words = str.split(" ");
//   let longest = "";
//   for (let word of words) {
//     if (word.length > longest.length) {
//       longest = word;
//     }
//   }
//   return longest;
// }
// console.log("Longest Word:", longestWord("Web Development Tutorial"));

// 13. 
// function countOccurrences(str, letter) {
//   return str.split(letter).length - 1;
// }
// console.log("Occurrences:", countOccurrences("JSResourceS.com", "o"));

// 14. 
// function calcCircumference(radius) {
//   console.log("The circumference is " + (2 * Math.PI * radius));
// }
// function calcArea(radius) {
//   console.log("The area is " + (Math.PI * radius * radius));
// }
// calcCircumference(5);
// calcArea(5);

              // chapter 38–42 
// // 1. 
// function power(a, b) {
//   return a ** b;
// }

// // 2. 
// function isLeapYear(year) {
//   return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
// }

// // 3. 
// function areaTriangle(a, b, c) {
//   let s = (a + b + c) / 2;
//   return Math.sqrt(s * (s - a) * (s - b) * (s - c));
// }

// // 4. 
// function average(m1, m2, m3) {
//   return (m1 + m2 + m3) / 3;
// }
// function percentage(m1, m2, m3) {
//   return ((m1 + m2 + m3) / 300) * 100;
// }
// function mainFunction(m1, m2, m3) {
//   let avg = average(m1, m2, m3);
//   let perc = percentage(m1, m2, m3);
//   document.getElementById("output").innerText =
//     `Average: ${avg.toFixed(2)}, Percentage: ${perc.toFixed(2)}%`;
// }

// // 5. 
// function customIndexOf(str, char) {
//   for (let i = 0; i < str.length; i++) {
//     if (str[i] === char) return i;
//   }
//   return -1;
// }

// // 6. 
// function deleteVowels(sentence) {
//   return sentence.replace(/[aeiou]/gi, "");
// }

// // 7. 
// function countSuccessiveVowels(text) {
//   let count = 0;
//   let vowels = "aeiou";
//   for (let i = 0; i < text.length - 1; i++) {
//     let first = text[i].toLowerCase();
//     let second = text[i + 1].toLowerCase();
//     if (vowels.includes(first) && vowels.includes(second)) {
//       count++;
//     }
//   }
//   return count;
// }

// // 8. 
// function convertDistance(km) {
//   let output = `
//     ${km} km = ${km * 1000} meters
//     | ${km * 3280.84} feet
//     | ${km * 39370.1} inches
//     | ${km * 100000} centimeters
//   `;
//   document.getElementById("output").innerText = output;
// }

// // 9.
// function overtimePay(hours) {
//   if (hours > 40) {
//     return (hours - 40) * 12;
//   }
//   return 0;
// }

// // 10. 
// function cashier(amount) {
//   let hundreds = Math.floor(amount / 100);
//   let fifties = Math.floor((amount % 100) / 50);
//   let tens = Math.floor(((amount % 100) % 50) / 10);

//   document.getElementById("output").innerText =
//     `Hundreds: ${hundreds}, Fifties: ${fifties}, Tens: ${tens}`;
// }

                    // Chapter 43–48 

// 1. 
function showAlert() {
  alert("You clicked the link!");
}

// 2. 
function mobileAlert(message) {
  alert(message);
}

// 3. 
function deleteRow(btn) {
  let row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);
}

// 4. 
function changeImage() {
  document.getElementById("hoverImage").src =
    "https://via.placeholder.com/150x100?text=Hovered";
}
function resetImage() {
  document.getElementById("hoverImage").src =
    "https://via.placeholder.com/150x100?text=Default";
}

// 5. 
let counter = 0;
function increaseCounter() {
  counter++;
  document.getElementById("counterValue").innerText = "Counter: " + counter;
}
function decreaseCounter() {
  counter--;
  document.getElementById("counterValue").innerText = "Counter: " + counter;
}
