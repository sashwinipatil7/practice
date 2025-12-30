//Array is a collection of simillar data type 
var arr1=["ashwini","akash","prakash","sneha","rahul"]
console.log(arr1);
console.log(arr1.length);
//length always start from 1
//console.log(typeofarr1);//property
console.log(typeof(arr1));//method
//push:
var arr2=arr1.push("sonali");
var arr2=arr1.push("sonali","sagar");
console.log(arr2);
console.log(arr1);
//pop:syntax:array.pop();
var arr3 =arr1.pop();
console.log(arr3);
console.log(arr1);
//remove the last element from the  array
//unshift
var arr4=arr1.unshift("ajay","rakesh");
console.log(arr4);
console.log(arr1);
//used to push the element into start of the array
//shift:array.shift();
var arr5 =arr1.shift();
console.log (arr5);
console.log(arr1);
//index of
var arr9 =arr1.indexOf("sneha");
//last index of
var arr10=arr1.lastIndexOf("prakash","akash");

var arr10=arr1.lastIndexOf("prakash");
//include
var arr11=arr1.includes("ashwini");
console.log(arr11);
//search
//var arr12=arr1.Search("sneha");
//console.log(arr12);
//sort:array.sort()
var arr14 =[7,8,"radha","suman",5,3];
var arr14 =arr1.sort();
//string:array.tostring()
var arr1 = ["hello", "world"];
var arr15 = arr1.toString(); // "hello,world"
//var arr15 = arr1.string("hello");
console.log(arr15);
console.log(arr1);
//join

var arr16 = arr1.join();
var arr16= arr1.join("");
var arr16 = arr1.join(" ");
var arr16 =arr1.join("Hello");
console.log(arr16);
console.log(arr1);


