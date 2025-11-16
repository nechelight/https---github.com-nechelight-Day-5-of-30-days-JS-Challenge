// Level Two

/* Exercise 1
Create a separate countries.js file and store the countries array in to this file, create a separate file web_techs.js and store the webTechs array in to this file. Access both file in main.js file
*/
import countries from "./countries.js";
import webTechs from "./web-techs.js";
console.log(countries);
console.log(webTechs);

/* Exercise 2
First remove all the punctuations and change the string to array and count the number of words in the array
*/
let text = `I love teaching and empowering people. I teach HTML, CSS, JS, React, Python`;
let words = text.split(" ");
console.log(words);
console.log(words.length);

/* Exercise 3
In the following shopping cart add, remove, edit items
*/
const shoppingCart = ["Milk", "Coffee", "Tea", "Honey"];
// 1: add 'Meat' in the beginning of your shopping cart if it has not been already added
shoppingCart.unshift(`Meat`);
console.log(shoppingCart);

// add Sugar at the end of your shopping cart if it has not been already added
shoppingCart.push(`Sugar`);
console.log(shoppingCart);

// remove 'Honey' if you are allergic to honey
shoppingCart.splice(4, 1);
console.log(shoppingCart);

// modify Tea to 'Green Tea'
shoppingCart.splice(3, 1, `Green Tea`);
console.log(shoppingCart);

/* Exercise 4 
 In countries array check if 'Ethiopia' exists in the array if it exists print 'ETHIOPIA'. If it does not exist add to the countries list. */
if (countries.includes(`Ethiopia`)) {
  console.log(countries[4].toUpperCase());
} else if (countries.push(`Ethiopia`)) {
  console.log(countries);
} else {
  console.log(`Invalid Input`);
}

/* Exercise 5 
In the webTechs array check if Sass exists in the array and if it exists print 'Sass is a CSS preprocess'. If it does not exist add Sass to the array and print the array. */
if (webTechs.includes(`Sass`)) {
  console.log(`Sass is a CSS preprocess`);
} else if (webTechs.push(`Sass`)) {
  console.log(webTechs);
}

/* Exercise 6
Concatenate the following two variables and store it in a fullStack variable. */

const frontEnd = ["HTML", "CSS", "JS", "React", "Redux"];
const backEnd = ["Node", "Express", "MongoDB"];
const fullStack = frontEnd.concat(backEnd);

console.log(fullStack);
