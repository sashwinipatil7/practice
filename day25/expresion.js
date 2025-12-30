
var str = "Hello I am Ashwini ,Iam Fine ";

// create a regex 
var regex1 = /Fine/;
var regex2 = new RegExp('Fine');
 console.log(regex2);


// Method from regex
// 1. test
var str1 = "Hello I am Ashwini, Iam Fine";
var regex3 = /Ashwini/;
var result1 = regex3.test(str1);
 console.log(result1);
// will return true if regular expression string is avalialble in given string.
// else will return false.

// 2. match
// var str2 = "Hello Javascript, welcome to the development";
var str2 = "Hello I am Ashwini,Iam Fine";
var regex4 = /Hello/;
var result2 = str2.match(regex4);
//var result2 = regex4.match(str2);
 console.log(result2);
// return array of first occurance of given string.
// in array it will give information about regex string like index, original string, string value.


// 3. matchAll -- TBD

// 4. replace
var str3 = "Hello Wellcome in code NG";
var regex5 = /HIII/;
var result3 = str3.replace(regex5, "Hi");
 console.log(result3); 
// it will replace the first occurance of given string.
// will return new string.
// if regular not found in given string then it will return original string as it is.


// 4. replaceAll(not cover)

// 5. split 
var str4 =  "Hello I am student, Hello";
 var result4 = str4.split(",");
var result4 = str4.split(/,\s*/); //  regular exp to devide the string into array based on comma.
 console.log(result4);
 
// 1. validate email 
// to validate the email ==> @, . ==> abc@pqr.in
var str5 ="Hello I am Ashwini ash@gmail.com";
var regex6 =/\S+@\S+\.\S+/;
 console.log(regex6.test(str5));
// it will return true if given string is having valid email.

// 2. validate phone number
var str6 = "+996543214587";
// var regex7 = /^(0|[+91]{3})?[7-9][0-9]{9}$/;
var regex8 = /^\+(\d{1,3})\s?\d{6,14}$/;
console.log(regex8.test(str6));
// it will return true if given strig is a valid phone number 
// else will return false.

