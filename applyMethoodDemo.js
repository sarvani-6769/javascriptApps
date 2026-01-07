//apply method
const sInfo = {
  sdetails: function (qualification, mobnum) {
    return this.rollnum + " " + this.Name + " " + qualification + "" + mobnum;
  },
};
const student = {
  rollnum: 20,
  Name: "keerthi",
};
console.log(sInfo.sdetails.apply(student, ["btech", 1234567890]));
