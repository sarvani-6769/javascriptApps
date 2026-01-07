//multiline strings to use backtick
let info = `Vignan's Lara Institute of Technology & Science (VLITS) is a private engineering college in Vadlamudi, Guntur, Andhra Pradesh, 
  established in 2007, known for its focus on quality tech education, good infrastructure, and strong CSE program, 
  offering UG/PG engineering courses affiliated with JNTUK,
aiming to develop globally competent engineers with practical skills and industry relevance`;
console.log(info);
//string intripoletion
let frst_name = "keerthi";
let last_name = "sathuluri";
console.log(`${frst_name} ${last_name}`);
//array destructing
let p_names = ["realme", "lg", "vivo"];
let [brand1, brand2, brand3] = p_names;
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const MovieInfo = {
  moviename: "bahubali",
  director: "rajamouli",
  producer: "shobu",
};
let { moviename, director, producer } = MovieInfo;
console.log(moviename);
console.log(director);
console.log(producer);
