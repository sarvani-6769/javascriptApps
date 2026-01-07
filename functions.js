//functions in js
//function without parameters
function showMessage() {
  console.log("hi");
}
showMessage();
//with parameters
function sumOfNumbers(a, b) {
  console.log(a - b);
}
sumOfNumbers(10, 20); // a,b are parameters and 10,20 are arguments

//return a value from a function
function mulOfNumbers(a, b) {
  return a * b;
} //frst you take parameters after that we store values and print
let z = mulOfNumbers(10, 20);
console.log(z);

//ES6 new functions(arrow function)
const arrowDemo = () => {
  console.log("arrow function demo");
};
arrowDemo();
//arrow function with parameters
const addNumbers = (a, b) => {
  console.log(a + b);
};
addNumbers(30, 40);
//in a simple way of above code
const addNums1 = (a, b) => a + b;
let ans = addNums1(20, 30);
console.log(ans);
//arow function with keyword and without
const mulNums1 = (a, b) => {
  return a * b;
};
let res = mulNums1(20, 30);
console.log(res);
//without return
const mulNums2 = (a, b) => a * b;
let res1 = mulNums1(10, 20);
console.log(res);
