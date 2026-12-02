// TODO: Create a multiline string using template literals 
let text = `
Welcome to my video.
You are welcome to start.
Feel free to pause anyway.
`;
console.log(text);

// TODO: Create a function that uses template literals for HTML generation 
function createStudent(name, age, role){
  return `
    <div>
      <h2> Name: ${name} </h2>
      <p> Age: ${age} </p>
      <p> Role: ${role} </p>
    </div>`
}
let studentHTML = createStudent("Siyamthanda", 22, "Developer")
console.log(studentHTML);

// TODO: Convert regular functions to arrow functions 
//Regular function
function addNumbers(a, b){
  return a + b;
}

//Arrow function
const addNumbersArrow = (a, b) => a + b;
console.log(addNumbersArrow(11, 11));

// TODO: Use arrow functions with array methods
//Using .map()
const numbers = [1, 2, 3, 4, 5]
const doubled = numbers.map(num => num * 2)
console.log(doubled);

//Using .filter()
const ages = [13, 22, 26, 16, 18]
const adults = ages.filter(age => age >= 18)
console.log(adults);

//Using .forEach()
const fruits = ["Apple", "Banana", "Orange"]
fruits.forEach(fruit => console.log(fruit));
