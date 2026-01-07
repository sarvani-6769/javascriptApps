//with closure
const counterResult = (() => {
  let counter = 0;
  return function () {
    counter += 1;
    return counter;
  };
})(); //self involking
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
