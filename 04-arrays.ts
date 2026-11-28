/*
ARRAYS

An array stores multiple values.

In TypeScript, you can define what type of values
an array is allowed to contain.

STRING ARRAY

const names: string[] = ["Anna", "John"];

NUMBER ARRAY

const ages: number[] = [20, 25, 30];

BOOLEAN ARRAY

const answers: boolean[] = [true, false, true];

You can also use Array<number>.

const numbers: Array<number> = [1, 2, 3];

ARRAY METHODS

You can use normal JavaScript array methods in TypeScript.

map()
filter()
find()
forEach()
push()

TypeScript checks that you use the correct types.

//*/

// 1. Create an array of strings containing three names.

const names: string[] = ["Anna", "John", "Sarah"];

// 2. Create an array of numbers containing five numbers.

const arays: number[] = [1, 3, 4, 5, 5];

// 3. Create an array of booleans.

const booleans: boolean[] = [true, false, true];

// 4. Create an array of programming languages.

const languages: string[] = ["Java", "Python"];

// 5. Create a number array and print its first element.

const numArray: number[] = [1, 2, 3, 4];
console.log(numArray[0])

// 6. Create an array of prices and calculate their total using reduce().

// 7. Create an array of names and display each name using forEach().

// 8. Create an array of numbers and use map() to multiply each number by 2.

// 9. Create an array of numbers and use filter() to get numbers greater than 10.

// 10. Create an array of strings and add a new string using push().
