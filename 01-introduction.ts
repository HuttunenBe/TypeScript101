
/*
TYPESCRIPT INTRODUCTION

What is TypeScript?

TypeScript is a programming language built on top of JavaScript.
It adds types to JavaScript so you can catch many mistakes
before running your code.

JavaScript:
let age = 25;

TypeScript:
let age: number = 25;

The : number tells TypeScript that age must contain a number.

Why use TypeScript?
1. Helps catch mistakes in your code.
2. Makes code easier to understand.
3. Provides better autocomplete in your code editor.
4. Helps you work with objects, functions and data safely.

IMPORTANT:
TypeScript is converted into JavaScript before it runs.
Browsers do not directly execute TypeScript.

File extensions:
.ts  = Regular TypeScript files.
.tsx = TypeScript files that contain React JSX.

How to get started:

1. Open your terminal.
2. Install TypeScript:

npm install -D typescript

3. Create a TypeScript configuration:

npx tsc --init

4. Compile a TypeScript file:

npx tsc 01-introduction.ts

You can now start writing TypeScript!

*/

// 1. Create a variable called name with the type string.

let named: string = "John";

// 2. Create a variable called age with the type number.

let age: number = 10;

// 3. Create a variable called isLearning with the type boolean.

let isLearning: Boolean = true;

// 4. Print all three variables using console.log.

console.log(named)
console.log(age)
console.log(isLearning)

// 5. Create two number variables and add them together.

const num: number = 10 
const num2: number = 30;

const sum: number = num + num2

// 6. Create a string variable containing your favourite programming language.

// 7. Create a boolean variable called isCompleted.

// 8. Create a variable called city and print its value.

// 9. Create a variable called price and multiply it by 2.

// 10. Write a comment explaining one difference between JavaScript and TypeScript.
