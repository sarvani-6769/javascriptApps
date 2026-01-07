//loops injs
//for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
//while loop
let j = 1;
while (j <= 10) {
  console.log(j);
  j++;
}
//do while loop
let k = 1;
do {
  console.log(k);
  k++;
} while (k <= 10);
//new loops in ES6(for in,for of)
//these loops are used to retrive data form iterables(iterables means either sting ,array to maintain bulk amount)
//for-of to take the values from array
let p_name = ["realme", "samsung", "vivo", "iphone"];
for (let names of p_name) {
  console.log(names);
}
//for-in
let p_names = ["realme", "samsung", "vivo", "iphone"];
for (let names in p_name) {
  console.log(names);
}
///example
let empinfo = {
  eid: 1001,
  enmae: "keerthi",
  esal: 60000,
};
for (let info in empinfo) {
  console.log(empinfo[info]);
}
//how to retrive from string
let collegename = "vignan";
for (let letters of collegename) {
  console.log(letters);
}
