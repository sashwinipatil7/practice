//
// find the missing number in array
let arr =[1,5,2,4];//3
let n= arr.length+1;
let sum =(n*(n+1)/2);
let total =arr.reduce((sum,num)=>sum+num);
let result =sum-total;
console.log(result);