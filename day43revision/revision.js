

// test8();
// Normal function
function test1(){
    console.log("Normal function");
}

 test1();


// Normal function with argument 
function test2(a, b){
    console.log(arguments); // {a: 10, b: 12}
    console.log("Normal function with argument");
}

// test2(10,12);


// normal fun with return keyword 
function test3(){
    return "this is with return keyword";
}

// Normal function with expression 
var test4 = function (){
    console.log("Function expression");
}

// test4();

// arrow function 
var test5 = ()=>{
    console.log("Arrow function");
}

// implicit arrow function 
var test6 = (a,b)=> a + b;
// test6(10, 12);

// explicit arrow function 
var test7 = (c,d) =>{
    // console.log(arguments); // not possible to return {a: 10, b: 12}
    console.log(this);
    c = c + 10;
    d = d + 15;
    return c * d;
}
// test7(10,12);

// Difference between normal and arrow functionn
// 1. syntax ==> arrow function supports short hand syntax 
// 2. return ==> return and functional brackets are not mandatory in one liner arrow function
// 3. arguments ==> it is a property suppoperted in only normal function
// 4. this ==> normal function has its own this keywork but arrow function does not have.
// 5. Normal without function expression can be hoisted but not possible in case of arrow function.

var obj1 = {
    name:"alex",
    age: 24,
    getDetails : function(){
        return this.name + " " + this.age;
    }
}

// console.log(obj1.name);
// console.log(obj1.getDetails());



var obj2 = {
    name:"alex",
    age: 24,
    getDetails : ()=>{
        return this.name + " " + this.age;
    }
}

// console.log(obj2.name);
// console.log(obj2.getDetails());
// console.log(this);

// 
function test8 (){
    console.log("Arrow function");
}


// Anonymous function :
// function with no name is called as 
// setTimeout(function (){
//     console.log("Timer function");
// }, 2000);

// IIFE (Immediate Invokable function Expression)
// (function (){
//     console.log("IIFE Function");
// })();



// default params :
function test10(a, b = 10){
    return a + b;
}

// console.log(test10(10));


// template literals 
var a = "Alex";
var test11 = "Hello "+ a + " Javascript";
var test11 = `Hello ${a} 
Javascript`;
// console.log(test11);

// rest operator 

function test12(a, ...rest){
    console.log(rest);
}
// test12(1,2,3,5,8,9);
// test12(1,2,3,5,8,9,10,45,88);
// test12(1,2,3,5,8,9,10,45,88, 99, 55);


// spread operator
var test13 = [];
var test14 = [];
var test15 = [1,2,...test13, ...test14];
// console.log(test15); 

function test16(x,y){
    return x * y;
}
var test17 = [10,12];
// console.log(test16(test17[0], test17[1]));
// console.log(test16(...test17));

var obj3 = {
    name:"Jack",
    age:15,
    education: "Engg"
}
// console.log({...obj1, ...obj3});

// var tets18 = [...test17, ...obj3]; // not possible to convert object to array.
var test18 = {...test17, ...obj3}; // possible to convert from array to object 
// console.log(test18);

// Object or Array desctuctor :
    // used to seperate the array or object values.
    // not going modify the original array or object.

    // console.log(test17);

    var firstValue = test17[0];
    var secondValue = test17[2];

    var [val1, val2] = test17;
    // console.log(val1, val2);

    var test19 = [1,4,5,8,9,7];
    var [v1, v2, ...restData] = test19;
    console.log(restData);

    // swiping the number :
    // [a, b] = [b, a];


    // set :
        // it is a special buit in object 
        // used to store unique data

        var set1 = new Set();
        // add : used to add the element to set 
        // delete: used to delete 
        // has : to checkt he data
        // clear : clear object 
        // size: to return the size 


        set1.add(20);
        set1.add(20);
        set1.add([{salary:'5k'}]);
        set1.add({age:55});
        console.log(set1);

        var obj4 = {
            name: "alex",
            name: "Jack"
        }
        // console.log(obj4);

        var arr = [1,2,5,2,4,1,2,3,1,5,2];
        // var unique = new Set(arr);
        var unique = [...new Set(arr)];
        // console.log(unique);

