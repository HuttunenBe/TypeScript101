
/*
TYPESCRIPT WITH REACT

React components can use TypeScript to define the types
of props, state and events.

PROPS

Props are information passed from one component to another.

interface UserProps {
    name: string;
    age: number;
}

function User({ name, age }: UserProps) {
    return <p>{name} is {age} years old.</p>;
}

STATE

You can use useState with a type.

const [age, setAge] = useState<number>(25);

For strings:

const [name, setName] = useState<string>("Anna");

EVENTS

You can specify the type of an event.

import { ChangeEvent } from "react";

function handleChange(event: ChangeEvent<HTMLInputElement>) {
    console.log(event.target.value);
}

*/

// 1. Create a component called Greeting that receives a name string prop.

// 2. Create a UserProps interface with name and age.

// 3. Create a User component that receives UserProps.

// 4. Create a ProductProps interface with name and price.

// 5. Create a Product component that displays its name and price.

// 6. Create a counter using useState with the type number.

// 7. Create a name input using useState with the type string.

// 8. Create a function that handles an input change using ChangeEvent<HTMLInputElement>.
