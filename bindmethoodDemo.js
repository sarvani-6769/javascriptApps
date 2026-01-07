//bind methood
const movieInfo = {
  moviedetails: function () {
    return this.heroname + " " + this.willanname;
  },
};
const pushpa = {
  heroname: "alluarjun",
  willanname: "fahad fassile",
};
let res = movieInfo.moviedetails.bind(pushpa);
console.log(res());
