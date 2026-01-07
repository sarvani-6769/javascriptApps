//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof empid); //number
var emobilenumber = 9555356564;
console.log(typeof emobilenumber);
var esalary = 45000.99;
console.log(typeof esalary);
var ename = "mahesh";
console.log(typeof ename);
var ename = true;
console.log(typeof ename);
var c_emp = true;
console.log(typeof c_emp);
var pf;
console.log(typeof pf);
var esi = null;
console.log(typeof esi);
var desg = ["developer", "hr", "manager"];
console.log(typeof desg);
var customer_info = {
  c_id: 2001,
  c_name: "rahul",
  c_adress: "guntur",
};
console.log(typeof customer_info);

//advance datatypes(es6)
var tcs_turnover = BigInt(34567899562345555);
console.log(typeof tcs_turnover);
var p_name = Symbol("samsung");
var p_name1 = Symbol("samsung");
console.log(typeof p_name);
console.log(p_name == p_name1);
