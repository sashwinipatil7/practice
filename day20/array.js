var arr = ["asp",'s',"45","34","pqr","well","sto"];
//map
var arr1 = arr.map((i)=> i+"demo");
console.log("map",arr1);
console.log("original array:",arr);
console.log();
//demo word add in each element
//find
var arr2 = arr.find((i)=> i>10);
console.log("find:",arr2);
console.log();
//find i>10 element in arr
var arr3 = arr.findIndex((i)=> i==10);
console.log("findIndex:",arr3);
console.log();
//findIndex is i==10 is not match so output is -1

var arr4 = arr.every((i)=> i>5);
console.log("every:",arr4);
console.log();
//arr.everyis not satisfied condition is i>5 so output every false
 // var arr5 = arr.Some((i)=> i>15);
  //console.log("Some:",arr5);
  //console.log();
//  //
var arr6 = arr.reduce((i,j)=> i-j);
console.log("Reduce:",arr6);
