var arr1 =["sunil","Akash","priya","Rutuja","Sweta","Yashraj","Akash"];
var str="Hello,Wellcome to software development"
var test1 = str.split("");
var test2 = test1.reverse();
var str2 = test2.join("");
//console.log(str2);
//string reverse
var str2 = str.split("").reverse().join("");//char reverse
var str =str.split(" ").reverse().join();//word reverse cooma madhe space
console.log(str2);
console.log(str);
//is Array
console.log(Array.isArray(arr1));
console.log(Array.isArray(str));
//used to check given data is Array or not
//slice
//syntax:array.slice(start index,end index-1)
var arr2 = arr1.slice(0,2);
var arr2 = arr1.slice(2,5);
console.log(arr2);
console.log(arr1);
//splice
//Array.splice(start indexedDB,how many element to removed newly added elements)
var arr3 = arr1.splice(0,2);//first 2 element removed
var arr3 = arr1.splice(0,2,"sameer");
var arr3 = arr1.splice(0,0,"sameer");
var arr3 = arr1.splice(3,1,"sameer","ayush","avani" );
console.log(arr3);
console.log(arr1);
