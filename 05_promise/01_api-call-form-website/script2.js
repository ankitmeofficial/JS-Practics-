// lets practics for async await hear 
let URL= " ";

async function getdata(){

    let fetchdata=await fetch(URL);
    let aftershorted=await fetchdata.json();
    console.log(aftershorted);

}