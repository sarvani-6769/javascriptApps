//call methood
const productInfo = {
  //pId: 1001,
  //pname: "realme",
  pdetails: function (rating, price) {
    return this.pId + " " + this.pname + " " + rating + " " + price;
  },
};
const product = {
  pId: 1001,
  pname: "realme", //to bind this we use call method
};
console.log(productInfo.pdetails.call(product, 4, 100000));
