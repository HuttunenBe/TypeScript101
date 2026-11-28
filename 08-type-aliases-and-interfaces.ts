
/*
TYPE ALIASES

A type alias allows you to create a reusable type.

type User = {
    name: string;
    age: number;
};

You can now use User when creating objects.

const user: User = {
    name: "Anna",
    age: 25
};

INTERFACES

An interface also describes the structure of an object.

interface Product {
    name: string;
    price: number;
}

const product: Product = {
    name: "Laptop",
    price: 999
};

TYPE VS INTERFACE

Both can describe object structures.

For basic development, you will often see both.
You do not need to master their advanced differences yet.

EXTENDING INTERFACES

An interface can extend another interface.

interface Person {
    name: string;
}

interface Employee extends Person {
    job: string;
}

Employee now has both name and job.

//*/

// 1. Create a type alias called User with name and age properties.

// 2. Create a User object using your type.

// 3. Create a type alias called Product with name and price.

// 4. Create a Product object using your type.

// 5. Create an interface called Person with name and country.

// 6. Create an interface called Car with brand and model.

// 7. Create an interface called Employee that extends Person and adds a job property.
