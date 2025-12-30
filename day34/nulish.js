// Nullish Coalscing is used to check the null and undefined condition at a time.
//  we can represent it by ??. 
var val = undefined;
 var val = null; 

// if(value != null && value != undefined){
   //  console.log("The value is "+value);
 //}

let defaultValue = null;

let result = val ?? defaultValue;

console.log(result);