// Level Three

/* Exercise 1
The following is an array of 10 students ages:
*/
import countries from "./countries.js";

const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];

// Sort the array and find the min and max age
ages.sort();
console.log(ages);

// Find the median age(one middle item or two middle items divided by two)
let median = (ages[4] + ages[5]) / 2;
console.log(median);

// Find the average age(all items divided by number of items)
let average = ages / 10;
console.log(average);

/* Exercise 2
 Find the middle country(ies) in the countries array */
let middle = countries[5];
console.log(middle);
