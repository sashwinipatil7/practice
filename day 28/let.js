let a1 = "ashwini patil"; // declaring the variable 
// global scope

function getData(){
// functional scope
    let a1 = "ashwini sardesai"; // checking the declaration
    a1 = true;             // checking the reassignment
    let a2 = 100; 
    console.log(a1);

    if(a2 == 100){
        // block scope
        let t3 = true;
         console.log(a1);
         console.log(a2);
         //console.log(a3);
    }
    // console.log(a1);
    // console.log(a2);
    // console.log(a3); // not possible to access here bcoz a3 is having block scope.
}


getData();
console.log(a1); 
// console.log(a2); // not possible to access here bcoz a2 is having functional scope.
// console.log(a3); // not possible to access here bcoz a3 is having block scope.


// let variable :
//     let variables are defined with let keword.
//     Reassignment is possible.
//     Redeclaration is not possible in same scope but possible in different scope.
//     having always block scope but we can use for functional or global scope.
//     also called as let is having lexical scope. 
