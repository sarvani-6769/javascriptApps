//this keyword
const empInfo = {
  efirstname: "keerthana",
  elastname: "sarvani",
  fullname: function () {
    return this.efirstname + " " + this.elastname;
  },
};
console.log(empInfo.fullname());
//feautures in this in new file(callmethoddemo,applymethooddemo,for only object  we use bind methoodDemo)
