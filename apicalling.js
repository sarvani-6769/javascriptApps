//how to call api server by using
//we have fake api website to support some information i.e(json placeholder)
//json-javascript object notation
//json,xml if you want transfer the data from client to server those are very useful
//xml-extension markup laungage which is contain tags
//json is human readble format
//in json property is also contain ""

//api calling with async await.
const postsInfo = async () => {
  try {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await result.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
