
/*
UNION TYPES

A union allows a variable to contain more than one type.

let id: string | number;

id = 123;
id = "ABC123";

The | symbol means OR.

LITERAL TYPES

You can limit a variable to specific values.

let status: "success" | "error" | "loading";

Only those three values are allowed.

OPTIONAL PROPERTIES

Use ? to make object properties optional.

interface User {
    name: string;
    age?: number;
}

The user must have a name but does not need an age.

TYPE CHECKING

Use typeof to check a value's type.

function printValue(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value * 2);
    }
}

*/

// 1. Create a variable that accepts either a string or a number.

// 2. Assign a number to it.

// 3. Assign a string to it.

// 4. Create a variable that accepts "success", "error" or "loading".

// 5. Create a variable that accepts "small", "medium" or "large".

// 6. Create a function that accepts a string or number and checks its type.

// 7. Create a User object type with an optional age property.

// 8. Create a Product object type with an optional description.
