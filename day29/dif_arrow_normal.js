// Difference between Normal function and Arrow function 

// a. Syntax :
    // Arrow function supports shortest syntax to write a function 

// b. this keword :
    // this keyword refers current context or current values.
    console.log(this);
    // console.log(window); // will not support in node js.

    test1 = "Hello Javascript";
    function test2 (){
        console.log(this.test1);
    }
    // test2();

    setTimeout(()=>{
        console.log(this.test1);
    }, 1000);

// this keyword with object in normal function

    var emp  = {
        empId: 142,
        empName:"Alex",
        getDetails: function (){
            console.log(this);
            // return "Name is "+this.empName; 
        }
    }
    emp.getDetails();
    emp.empId = 46;
    emp.empName = "Jack";
    emp.getDetails();

// this keyword with object in arrow function

    var emp  = {
        empId: 142,
        empName:"sham",
        getDetails: ()=>{
            console.log(this);
             return "Name is "+this.empName; 
        }
    }
    emp.getDetails();
    emp.empId = 46;
    emp.empName = "ram";
    emp.getDetails();


// c. return keword 
    // In normal function return keyword is mondatory.
    // In arrow function return keyword is not mandatory if function body is of one line
var arr = [13,22,43,54,75];
var res = arr.filter((i)=> i > 13 );
console.log(res);

// d. arguments :
// In normal function arguments property will directly give object of params
//  In arrow function it does not give the object of params.
    function test3(a,b){
        console.log(arguments);
    }
    test3(10,12);

var arr1 = [1,2,3,4,5];
var res = arr1.filter((i)=>{
    console.log(arguments);
} );