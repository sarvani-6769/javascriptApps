//call back func as "ananamus"(nameless) func
let prices = [20000, 30000, 40000, 50000];
const new_prices = prices.map((val) => {
  return val - 5000;
});
console.log(new_prices);
//call back function with name
function sample() {
  console.log("hi");
}
function demo(callback) {
  return callback;
}
demo(sample());
