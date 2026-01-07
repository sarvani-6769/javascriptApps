//objects in js
const movieInfo = {
  title: "akhanda2",
  hero: "balayya",
  director: "Boyapati",
};
//i just need director name how to get(either .property or square bracket)
console.log(movieInfo.director);
console.log(movieInfo["hero"]);
//for in loop
for (let info in movieInfo) {
  console.log(movieInfo[info]);
}
//advance methoods(for only properties new metthood is "Object.keys")
Object.keys(movieInfo).forEach((key) => {
  console.log(key);
});
//object.values to used for retrive only values
Object.values(movieInfo).forEach((values) => {
  console.log(values);
});
//object.entries to use property and name
Object.entries(movieInfo).forEach((entry) => {
  console.log(entry[0] + " " + entry[1]);
});
//for of by using  to get key and values
for (let [info, infoval] of Object.entries(movieInfo)) {
  console.log(info + " " + infoval);
}
/// nested object information
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
//just need ford car models
console.log(myObj.cars[0].models);
//cartObject
const cartItems = {
  products: [
    { pid: 1, pname: "drone", pprice: 1500 },
    { pid: 2, pnmae: "ac", pprice: 30000 },
  ],
  shippingAdress: { aname: "guntur", pincode: 533323, street: "acolony" },
  userInfo: { name: "keerthi", id: 101 },
};
//i want only user name
console.log(cartItems.userInfo.name);
//object.is,object...extra methods explore
