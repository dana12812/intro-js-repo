let myString ='Hello Dana';
let myOtherString ='Hello Dana again';
console.log(typeof myString);

// Print string 

let myNumber = 15;
console.log(typeof myNumber);

// Print number

console.log(typeof 12.34);

let cohort;
console.log(cohort);
// Prints: undefined

console.log(typeof null);
// Prints: object 

let username = `friend`;

// let greeting = `Hello,`;


let greeting = `Hello, ${username}`

console.log(greeting);

let longString = `Hello, and welcome to the application!
Get started by logging in below!
We're happy to have you.`;

console.log(longString);

console.log(typeof"1"+1);

// next chapter
let dana ='Dana';
console.log(true && dana && true);

console.log(true && 'false' && '5');

const val = 3;

if (val === 1)
    { 
    console.log('val is one');
}
else if(val === 2)
    { 
    console.log('val is two');
}
else if (val === 3)
    { 
    console.log('val is three');
}
else{ 
    console.log('not any of the above');
}