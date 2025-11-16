// Level One

/* Exercise One
Declare an empty array;
*/
const empty = [];

/* Exxercise Two
Declare an array with more than 5 number of elements
*/
const churches = [
  `Living Faith`,
  `Salvation Ministry`,
  `CCi`,
  `City Builders`,
  `Anagkazo`,
  `Remnants`,
  `Chanting Chapel`,
];

/* Exercise Three
Find the length of your array
*/
console.log(churches.length);

/* Exercise Four
Get the first item, the middle item and the last item of the array
*/
console.log(churches[0]);
console.log(churches[3]);
let lastIndex = churches.length - 1;
console.log(churches[lastIndex]);

/* Exercise Five 
Declare an array called mixedDataTypes, put different data types in the array and find the length of the array. The array size should be greater than 5
*/
const mixedDataTypes = [
  `Neche`,
  7,
  { student: true },
  { married: false },
  { school: `Unizik` },
  { job: `front-end dev` },
  { interest: `growing` },
];
console.log(mixedDataTypes);
console.log(mixedDataTypes.length);

/* Exercise Six
Declare an array variable name itCompanies and assign initial values Facebook, Google, Microsoft, Apple, IBM, Oracle and Amazon
*/
const companies = [
  `Facebook`,
  `Google`,
  `Microsoft`,
  `Apple`,
  `IBM`,
  `Oracle`,
  `Amazon`,
];

/* Exercise Seven
Print the array using console.log()
*/
console.log(companies);

/* Exercise Eight
Print the number of companies in the array
*/
console.log(companies.length);

/* Exercise Nine
Print the first company, middle and last company
*/
console.log(companies[0]);
console.log(companies[3]);
let companyIndex = companies.length - 1;
console.log(companies[companyIndex]);

/* Exercise Ten
Print out each company
*/
// const companyString = [
//   `Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon`,
// ];
// const company = companyString.split(",");
// console.log(company);

/* Exercise 11
Change each company name to uppercase one by one and print them out
*/
console.log(companies[0].toUpperCase());
console.log(companies[1].toUpperCase());
console.log(companies[2].toUpperCase());
console.log(companies[3].toUpperCase());
console.log(companies[4].toUpperCase());
console.log(companies[5].toUpperCase());
console.log(companies[6].toUpperCase());

/* Exercise 12
Print the array like as a sentence: Facebook, Google, Microsoft, Apple, IBM,Oracle and Amazon are big IT companies.
*/
console.log(`${companies} are big IT companies`);

/* Exercise 13
Check if a certain company exists in the itCompanies array. If it exist return the company else return a company is not found
*/
console.log(companies.includes(`Google`));
console.log(companies.includes(`Moniepoint`));

/* Exercise 14 
Sort the array using sort() method */
console.log(companies.sort());

/* Exercise 15
Reverse the array using reverse() method
*/
console.log(companies.reverse());

/* Exercise 16
 */

/* Exercise 17
Slice out the first 3 companies from the array
*/
console.log(companies.slice(-4));

/* Exercise 18
Slice out the last 3 companies from the array
*/
console.log(companies.slice(4));

/* Exercise 19
Slice out the middle IT company or companies from the array
*/
console.log(companies.splice(3, 1));

/* Exercise 20
Remove the first IT company from the array
*/
console.log(companies.splice(0, 1));

/* Exercise 21
Remove the middle IT company or companies from the array
*/
