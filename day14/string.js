var str="Wellcome in Code NG,Wellcome in javascript";
//replace
var t1=str.replace("in","on");
console.log(t1);
//replace all
var t2=str.replaceAll("in","on");
console.log(t2);
//search
var t3=str.search("number");
console.log(t3);
//start with
var startstr=str.startsWith("hello guys");
console.log("startswith method:"+ startstr);
//end with
var endstr=str.endsWith("session");
console.log("endwith method : " + endstr);


console.log(t2);

var t4=t1.includes("Wellcome");
console.log(t4);

//split
var splitstr1=str.split();
console.log(splitstr1);
var splitstr2=str.split(",");
console.log(splitstr2);
var splitstr3=str.split('');
console.log(splitstr3);
var splitstr4=str.split("");
console.log(splitstr4);





