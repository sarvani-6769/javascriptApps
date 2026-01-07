//promises logic it is one methood in call back to write simply
const movie_rating = new Promise((resolve, reject) => {
  let rating = 3;
  if (rating > 4) {
    resolve("Good movie");
  } else {
    reject(" waste of our time");
  }
});
//call promises(.then,.catch)
movie_rating
  .then((result) => {
    console.log(result);
  })
  .catch((result) => {
    console.log(result);
  });
