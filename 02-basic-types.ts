/*
BASIC TYPES

TypeScript allows you to specify what kind of value
a variable can contain.

STRING
Used for text.

let name: string = "Anna";

NUMBER
Used for numbers, including decimals.

let age: number = 25;
let price: number = 19.99;

BOOLEAN
Used for true or false values.

let isStudent: boolean = true;

ANY
Allows any type of value.
Avoid using any when possible because it removes
many of TypeScript's safety benefits.

let value: any = "Hello";

UNKNOWN
Can contain any value but must be checked before
you use it as a specific type.

let value: unknown = "Hello";

NULL AND UNDEFINED
Represent an empty or missing value.

let empty: null = null;
let missing: undefined = undefined;

*/

// 1. Create a string variable called firstName.

let firstName: string = "John";

// 2. Create a number variable called age.

let age2: number = 30;

// 3. Create a boolean variable called isLoggedIn.

let isLoggedIn: boolean = true;

// 4. Create a number variable called height.

let number: number = 10;

// 5. Create a string variable called country.

let country: string = "finland";

// 6. Create a boolean variable called hasLicence.

let hasLicence: boolean = true;

// 7. Create a variable with the type any.

let any: any = "hello";

// 8. Change the value of your any variable to a number.

any = 10;

// 9. Create a variable with the type unknown.

let unknownValue: unknown = "hello";

// 10. Create a variable with the value null and the type null.

let nullValue: null = null;

// 11. Create a variable with the type string and assign it a number.
//    Observe the TypeScript error.

// 12. Create three variables with different types and print them.

let number2: number = 10;
let string2: string = "hello";
let boolean: boolean = true;
