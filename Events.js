//to click any button alert was appear for in event .js
function sample() {
  alert("HI");
}
let btnvalue = document.getElementById("demo"); //to communictae the btn that metthod is addeventlistener
addEventListener("click", sample);
//button 2
function sample1() {
  alert("Hello");
}
let btnvalue1 = document.getElementById("demo1"); //to communictae the btn that metthod is addeventlistener
addEventListener("click", sample1);
//if we cursor on text its change the colour that is  methood mouseover and mouseout (adv)
let headervalue = document.getElementById("header");
const mouseover = () => {
  headervalue.style.color = "blue";
};
let mouseout = () => {
  headervalue.style.color = "";
};
headervalue.addEventListener("mouseover", mouseover);
headervalue.addEventListener("mouseout", mouseout);
//to what u write the data that can bind in para
let inputvalue = document.getElementById("ip");
let pvalue = document.getElementById("p1");
const inputlogic = () => {
  let uservalue = inputvalue.value;
  pvalue.textcontent = uservalue;
};
inputvalue.addEventListener("input", inputlogic);
