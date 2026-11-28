
/*
TYPE INFERENCE

TypeScript can sometimes understand the type automatically.

For example:

let name = "Anna";

TypeScript understands that name is a string.

You do not always need to write:

let name: string = "Anna";

TypeScript can also understand numbers and booleans.

let age = 25;
let isStudent = true;

LET AND CONST

let allows you to change the value.

let age = 25;
age = 26;

const does not allow you to reassign the variable.

const name = "Anna";

TypeScript also uses the initial value to determine
the type of a variable.

*/

// 1. Create a variable called name and let TypeScript infer its type.

let name2 = "John";

// 2. Create a variable called age and let TypeScript infer its type.

let age3 = 30;

// 3. Create a variable called isStudent and let TypeScript infer its type.

let isStudent2 = true;

// 4. Create a variable called price using const.

const price = 19.99;

// 5. Create a variable called city using let and change its value.

// 6. Create a variable called language using const.

// 7. Create a number variable without explicitly writing its type.

// 8. Create a function that returns a number and let TypeScript infer the return type.
