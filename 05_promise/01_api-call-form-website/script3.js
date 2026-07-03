// in this example when we pass num first it take as first index value and myarrindex will be consider as the index of the array , at place of this we can pass any variable name

// let myarr=[1,2,3,4,5];
// myarr.forEach((num,myarrindex)=>{
// console.log(`${myarrindex} ${num}`);
// })


// now we will play with object inside array and foreach .
let person = [
  {
    name: "akg",
    age: 23,
  },
  {
    name: "ankit ",
    age: 23,
  },
];

person.forEach((name) => {
  console.log(`${name.name}`);
  console.log(`${name.age}`);
});

// in above there is two object inside array , and name is accesseing the first element and by useing this we are accessing the name and age both also ,



























