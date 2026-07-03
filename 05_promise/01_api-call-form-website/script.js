console.log("hn ji ");
async function getdata() {
  try {
    let pending = await fetch("https://dogapi.dog/api/v2/breeds");
    let finaldata = await pending.json();
    console.log(finaldata);
    // console.log(pending.json());
    // extracting breed name 
    finaldata.data.forEach((breed) => {
        console.log(breed.attributes.name);
      });
      
  } catch {
    console.log("there is an error in featching data", error);
  }
}
getdata();
