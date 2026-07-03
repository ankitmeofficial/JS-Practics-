let class1 = {
  first_name: "Ankit",
  last_name: "Kumar",
  showname: function () {
    console.log(this.first_name + " " + this.last_name);
  }
};

class1.showname();
console.log(class1.first_name);


let class2 = {
    first_name: "ramu",
    last_name: "raj",
};
class1.showname.call(class2);




