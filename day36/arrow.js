// Arrao function has been added in ES6 version.
// There are multiple ways to create a function
// 

// 1. Normal function 
function test1(){
    console.log('Normal function');
}
test1();

// 2. Normal function with arguments 
function test2 (a,b){
    console.log('Normal function with argument');
    return a + b;
}

test2();

// 3. Function expression : assigned function to variable
    // var a = b + c ;
    var test3 = function(){
        console.log("Function expression");
    }

    test3();

// 4. Arrow function : 
    // syntax : ()=>{}
     var test4 = ()=>{
        console.log("Arrow function");
    }

// 4a. Implicit arrow function : bcoz return keyword and functional brackets are not required.
        // used in case signle line function body 
     var test5= (a, b) => a + b;
     var test5= (a, b) => (a + b);
    var test5= () => console.log("Arrow function witout argument");

     console.log(test5(10,12)); 
    console.log(test5()); 

// 4b. Explicit arrow function : bcoz return keyword and functional brackets are required.
        // used in case multiple lines of function body 

    var test6 = (c, d) => {return c + d};
    console.log(test6(12,12));


// 5. Anonymous Function :
    // the function which does not have name is called as Anonymous function. 
    setTimeout(function (){
        // Normal anonymous function
        console.log("This is a callback function but not having the name so called as Anynomous fuction");
    }, 2000);

    setTimeout(()=>{
        // Arrow anonymous function
        console.log("This is a callback function but not having the name so called as Anynomous fuction");
    },4000);// Arrao function has been added in ES6 version.
    // There are multiple ways to create a function
    // 
    
    