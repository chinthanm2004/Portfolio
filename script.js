/*
Scope-- Visibility of variables.
1.Global--can be accessible anywhere in the code
2.Block--The variables can be accessible only in the decalred block
3.function--The variables declared in the function can be accessible inside the function itself not outside of that.

Data types--two types(Primitive and non primitive)
Primitive-- Includes Number, String, Boolean, Null, Undefined, BigInt, and Symbol.
non--Includes Object, Array, and Function used to store complex data.
Variables-- container used to store the data (let,const,var)
1.let-- has block scope and cannot be redeclared in te same scope but can be reassigned.
2.const--has block scope and cannot be reassigned but can be redeclared.
3.var--The var keyword is used to declare a variable. It has a function-scoped or globally-scoped behaviour.

1. Number: let n = 42;
2. String:let s = "Hello, World!";
3. Boolean:let bool= true;
4. Undefined: let notAssigned;   console.log(notAssigned);
5. Null: let empty = null;
6. Symbol: let sym = Symbol('unique');
7. BigInt:let bigNumber = 123456789012345678901234567890n;

1.Arrays:
  let cars=[1,2,3];
  console.log(car[0])
2.objects
  let person={name:"chris",age:25};
  person.name;
3.functions
  function add(a,b)
  {return a+b;}
  console.log(add(2,3));

 You should use objects when you want the element names to be strings (text).
 You should use arrays when you want the element names to be numbers.

*Objects:
 Objects are variables that can store both values and functions.
 Values are stored as key:value pairs called properties.
 Functions are stored as key:function() pairs called methods.

*for-in loop:iterates enumerable keys of objects
 const person = { name: "Alice", age: 22, city: "Delhi" };
 for (let key in person) {
  console.log(key, ":", person[key]);
 }

*For each loop: The forEach loop executes a provided function once for each element in an
 array.
 const numbers = [10, 20, 30];
 numbers.forEach(function(num) {
  console.log(num);
 });

*Function:
 Functions in JavaScript are reusable blocks of code designed
 to perform specific tasks. They allow you to organize, reuse, and modularize code. 
 They can take inputs, perform actions, and return outputs.

Default Parameters
 Default parameters are used when no argument is provided during the function call.
 If no value is passed, the function automatically uses the default value.
 function greet(name = "Guest") {
  console.log("Hello, " + name);
 }
 greet();
 greet("Aman");

1. Named Function
A function that has its own name when declared. It’s easy to reuse and debug because the
 name shows up in error messages or stack traces.

function greet() {
  return "Hello!";
}
console.log(greet());

2. Anonymous Function
An anonymous function is a function defined without an explicit name. 
It is commonly used as a callback or assigned to a variable.
const greet = function() {
  return "Hi there!";
};
console.log(greet());

3. Function Expression
A function expression is a function created as part of an expression and assigned to a 
variable or passed to another function. It can be named or anonymous.
const add = function(a, b) {
  return a + b;
};

console.log(add(2, 3));
4. Arrow Function (ES6)
A new way to write functions using the => syntax. 
They are shorter and do not have their own this binding, which makes them useful in some 
cases.
const square = n => n * n;
console.log(square(4));

5. Immediately Invoked Function Expression (IIFE)
IIFE functions are executed immediately after their definition.
They are often used to create isolated scopes.
(function () {
    console.log("This runs immediately!");
})();

6. Callback Functions
A callback function is passed as an argument to another function and is executed after the
 completion of that function.
function num(n, callback) {
    return callback(n);
}
const double = (n) => n * 2;
console.log(num(5, double));

7. Constructor Function
A special type of function used to create multiple objects with the same structure. 
It’s called with the new keyword.
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const user = new Person("Neha", 22);
console.log(user.name);

8. Async Function
Functions that handle asynchronous tasks. Declared with async, they return a Promise, 
and you can use await inside them to pause until another Promise resolves.
async function fetchData() {
  return "Data fetched!";
}
fetchData().then(console.log);

9. Generator Function
Declared with an asterisk *, these functions can pause execution using yield and resume later
. Useful for lazy loading values or handling iterators.
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}
const gen = numbers();
console.log(gen.next().value); 
console.log(gen.next().value);

10. Recursive Function
A function that calls itself until a condition is met. Very useful for problems like 
factorial, Fibonacci, or tree traversals.
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));

11. Higher-Order Function
 A function that either takes another function as a parameter or returns another function.
 These are common in JavaScript (e.g., map, filter, reduce).
 function applyOperation(a, b, operation) {
    return operation(a, b);
 }
function add(x, y) {
    return x + y;
 }
 console.log(applyOperation(2, 3, add));
 applyOperation() is a higher-order function because it accepts another function (add) as an argument.
 The passed function is executed inside applyOperation().

12. Nested Functions
Functions defined within other functions are called nested functions. 
They have access to the variables of their parent function.
function outerFun(a) {
    function innerFun(b) {
        return a + b;
    }
    return innerFun;
}
const addTen = outerFun(10);
console.log(addTen(5));

13. Pure Functions
 Pure functions return the same output for the same inputs and do not produce side effects.
 They do not modify state outside their scope, such as modifying global variables, changing
  the state of objects passed as arguments, or performing I/O operations.
 function pureAdd(a, b) {
    return a + b;
 }
 console.log(pureAdd(2, 3));

14. Rest Parameter Function
 Uses the ... syntax to collect remaining arguments into an array. Useful when the number of
 arguments is unknown.
 function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
 }
 console.log(sum(1, 2, 3, 4));

*event Listener
 element.addEventListener(event, function, useCapture);
 here usecapture is optional

*DOM
1. getElementById
 const element = document.getElementById("intro");

2.getElementByClassName
 const x = document.getElementsByClassName("intro");

3.getElementByTagName
 const element = document.getElementsByTagName("p");

 const x = document.getElementById("main");
 const y = x.getElementsByTagName("p");

 To find HTML elements that match a CSS selector,
 use the querySelector() or the querySelectorAll() method

4.QuerySelector
 const myPara = document.querySelector(".demo");
 It will take the first matching css selector

5.querySelectorAll
 <p class="demo">One</p>
 <p class="demo">Two</p>
 const myItems = document.querySelectorAll(".demo");
 It will take all making selectors

	    BlockScope	   Redeclare	   Reassign	  Hoisted	
var	    No(Function)	Yes	            Yes	        Yes	
let	    Yes	            No	            Yes	        Yes	
const	Yes	            No	            No	        Yes	

Feature	       var	                            let	                    const
Scope	       Function or global scope	    Block-scope { }	        Block-scope { }
Reassignment   Can be updated	            Can be updated	        Cannot be updated
Redeclaration  Can be redeclared	        Cannot be redeclared	Cannot be redeclared
Hoisting	   Initialized as undefined	  Hoisted,not initialized	Hoisted, not initialized

*with function expression
 const car=function (a,b){return a+b};
 console.log(car(2,3));

*with arrow function
 const car=(a,b)=>a+b;
 onsole.log(car(2,3));

*Template literal
 const name="muni";
 const age =22;
 console.log(`My ${name} and ${age}`);

* destructuring: is basically used to unpack the objects or arrays into variables
 using objects:
 const person = { name: "chinthan", age: 22 }; // Quotes added around "chinthan"
 const { name, age } = person;
 console.log(name); // "chinthan"
 console.log(age);  // 22

 using array:
 const colors = ["red", "green", "blue"];
 // Unpack by position
 const [first, second, third] = colors;
 console.log(first);  // "red"
 console.log(second); // "green"
 console.log(third);  // "blue"

*Rest parameters:THe ... operator used instead of parameters so we can use as any arguments
 as possible
 function myFunc(...args) {
    console.log(args);
 }
 myFunc(1, 2, 3, 4, 5,6,7,8,9);

*Spread operator: is used to expand an array or object into individual elements.
 It allows you to easily pass elements from an array as separate arguments
 const n = [1, 2, 3];
 const ne = [...n, 4, 5];  
 console.log(ne);

 const obj1 = { a: 1, b: 2 };
 const obj2 = { b: 3, c: 4 };
 const combined = { ...obj1, ...obj2 };
 console.log(combined)

Feature	    Rest Parameter	                            Spread Operator
Syntax      function(...args) {}                        [...array], {...object}
Purpose	    Collects multiple arguments into an array	Expands elements of an array, object, or string
Usage	    Function parameters	                        Arrays, objects, function calls
Returns 	An array	                                Individual element

*map(): basically used to create an array with the existing array and a function like what 
 the array should look like
 const person=[1,2,3,4];
 const era=person.map(a=>a+1); here a can be anything just for temporary we use it
 console.log(era);

 using function
 const persons = [
  {firstname : "Malcom", lastname: "Reynolds"},
  {firstname : "Kaylee", lastname: "Frye"},
  {firstname : "Jayne", lastname: "Cobb"}
 ];
 persons.map(getFullName);
 function getFullName(item) {
  return [item.firstname,item.lastname].join(" ");
 }

 using arrow function
 const persons = [
  { firstname: "Malcom", lastname: "Reynolds" },
  { firstname: "Kaylee", lastname: "Frye" },
  { firstname: "Jayne", lastname: "Cobb" }
 ];
 const fullNames = persons.map(item => [item.firstname, item.lastname].join(" "));

*filter:will give condition so it filters out oly the ones which is true
  const person=[1,2,3,4];
  const era=person.filter(a=>(a>1));
  console.log(era);

*Reduce():The reduce() in JavaScript is used to combine all elements of an array into a 
 single value by applying a callback function to each element.

 Accumulator: stores the result after each iteration
 currentValue: the current element being processed
 currentIndex: index of the current element
 const numbers = [15.5, 2.3, 1.1, 4.7];
 demo = numbers.reduce(getSum, 0);
 function getSum(total, num) {
   return total + num;
 }
 console.log(demo);

*Promises make handling asynchronous operations like API calls, file loading, or time delays
 easier. Think of a Promise as a placeholder for a value that will be available in the 
 future. It can be in one of three states

 Pending: The task is in the initial state.
 Fulfilled: The task was completed successfully, and the result is available.
 Rejected: The task failed, and an error is provided.

 let promise = new Promise((resolve, reject) => {
    // Perform async operation
    if (operationSuccessful) {
        resolve("Task successful");
    } else {
        reject("Task failed");
    }
  });
  promise
      .then((message) => console.log(message)) // On success
      .catch((error) => console.error(error)); // On failure

*asyn/await:
 async function getData() {
  let response = await fetch("fetch.txt");
  let text = await response.text();
  myDisplayer(text);
 }
 // Call the async function
 getData();

 The async and await keywords make Promise-based code easier to read.
 They let asynchronous code look much like ordinary synchronous code.
 Behind the scenes, async and await still use Promises.
 The async keyword before a function makes the function return a promise.

 The await keyword waits for a Promise to settle.
 It can only be used inside an async function or at the top level of a JavaScript module.
 While the async function is waiting, the rest of the program can continue running.

*fetch: basically used to convert the file to .txt format for the javascript functuality

*try/catch
 try {
  // Code that may cause an error
 } catch (error) {
  // Code to handle the error
 } finally {
  // Code that always runs, no matter what
 }

*call()
 The call() method is used to call a function with an object as an argument.
 The call() method takes this as the first argument.
 Additional arguments are passed as a comma-separated list.

 const person1 = { name: "John" };
 const person2 = { name: "Paul" };
 const person3 = { name: "Ringo" };
 function greet(a) {
  return a + " " + this.name;
 }
 greet.call(person3, "Hello");

 The call() method takes arguments separately.
 The apply() method takes arguments as an array.

*apply()
 const person1 = { name: "John" };
 const person2 = { name: "Paul" };
 const person3 = { name: "Ringo" };

 function greet(a) {
  return a + " " + this.name;
 }

 greet.apply(person3, ["Hello"]);

*bind()
 The most common use of bind() is to make sure a function always uses the same this value.
 const person1 = { name: "John" };
 const person2 = { name: "Paul" };
 const person3 = { name: "Ringo" };
 function greet() {
  return "Hello " + this.name;
 }
 const greetJohn = greet.bind(person1);
 greetJohn();  greetJohn is a new function that always uses person1 as this.

*closure: when we have nested function function inside function, and we will be able to use
 the variables declared in the outer function in insode function

*Event Loop
 avaScript is single-threaded, it uses the event loop to manage the execution of multiple 
 tasks without blocking the main thread.

 console.log("Start");

 setTimeout(() => {
    console.log("setTimeout Callback");
 }, 0);

 Promise.resolve().then(() => {
    console.log("Promise Resolved");
 });

 console.log("End");

 console.log("Start") executes first.
 setTimeout schedules its callbacks but does not execute it immediately.
 Promise.resolve().then() is placed in the microtask queue and executes before the callback queue.
 Promise Resolved appears before setTimeout Callback due to microtask priority.
 */