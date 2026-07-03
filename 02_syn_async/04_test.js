async function getData(){
    let datafetch=await  fetch("link");
console.log(await datafetch.json);
}

getData();

