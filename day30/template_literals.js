var name ="ashwini";
var age ="25";
//normals method
console .log("my name is"+name+"and also age is"+age);
//iife method
var str2 =" My Name Is ${name}and my age is ${age}";
console.log(str2);

//Template Literals :
//     This feature supports multi line string and able to use variables inside the string without breaking it.

//default parameters
console.log("default parameters");
function area(r,pi =3.14){
    var area =pi*r*r;
    console.log(area);

}
area(40,50);
area(40,54);
area(50,32);
//Default Params :
//     Default params are used to give the dafulat values to the function when it not paased while calling the function.
//     So when we pass the value while calling the fuction it will take updated value instead of default value.
//     always we need to give default params at the end of arguments of the function

console.log("Rest...");
function sub (a,b,... restParms){
    var c =a-b;
    console.log(c);


}
sub(90,50);
sub(56,43,45,32,87,65,98);
// Rest Operator :
    // Rest operator is used to handle multiple arguments when we don't know the exact count of params.
    // this will return all the elements into one array on which we can perform the operation. 
    // rest operator shoul be at the end of argument of the function.
