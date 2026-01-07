//variables in js
var p_name = "realme";
//es6 keywords
let p_description = "awesome product";
const p_price = 13000;
///drawbacks of var
var p_name = "samsung";
console.log(p_name);

for (var i = 1; i <= 10; i++) {
  console.log("inner i value:" + i);

  console.log("outer i value:" + i);
}

for (const i = 1; i <= 10; i++) {
  console.log("inner i value:" + i);

  console.log("outer i value:" + i);
}
const pan_number = "sqlb2356l";
console.log("pan number:" + pan_number);
