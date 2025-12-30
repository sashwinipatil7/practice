// var t1 = "Hello how are you"; // declaring the variable 
// // global scope

// function getData(){
// // functional scope
//    var  t1 = "Hello rada";   // checking the redeclaration 
//     t1 = true;               // checking the reassignment
//     var t2 = 98; 
//      console.log(t1);

//     if(t2 == 98){
//         // block scope
//         var t3 = true;
//     //      console.log(t1);
//     //      console.log(t2);
//     //      console.log(t3);
//      }
//      console.log(t1);
//     console.log(t2);
//      console.log(t3); 
// }


// getData();
// console.log(t1); 
// // console.log(t2); // not possible to access here bcoz t2 is having functional scope.
// // console.log(t3); // not possible to access here bcoz t3 is having block scope.


// // var variable :
// //     var variables are defined with var keword.
// //     Reassignment is possible
// //     Redeclaration is possible
// //     having global or functional scope.

 var vara = "ashwini patil"; // global scope

function getData() { // define the function
    var vara = "ashwini sardesai"; // 
    vara = true; // now vara is reassigned to a boolean
  
    var varb = 76; // declared with var inside function
  
    console.log(vara); // true
  
    if (varb === 76) { // comparison (===), not assignment (=)
      var c = true; // var is function-scoped, so available in entire getData()
      console.log(vara); // true
      console.log(varb); // 76
      console.log(c); // true
    }
  
    console.log(vara); // true
    console.log(varb); // 76
    // console.log(c); // would also work because var is function scoped
  }
  
  getData();
  
  console.log(vara); // "ashwini patil" (global vara, unaffected by function scope)
  console.log(typeof varb); // undefined, varb is not accessible outside getData
  