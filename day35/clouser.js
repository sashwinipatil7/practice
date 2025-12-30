// function login(username, password, captch){

//     // going to write business logic for login process.
//     console.log("going to write business logic for login process");

//     // generate OTP
//     generateOTP('user1','pass1', '654656565656');
// }

// function generateOTP(username, password, mobileNo){

//     // business logic to generate OTP 
//     console.log("business logic to generate OTP");

// }

// login('user1','pass1','ABCDEF');
// generateOTP('user2','pass2', '54455656565656');
// we dont need this external call for generateOTP()


// so solution to above problem is Closure.

function login(username, password, captch){
    // outer function
    console.log(username, password, captch);

    // going to write business logic for login process.
    console.log("going to write business logic for login process");
    
    // console.log(mobileNo);
    // not able to access inner function properties in outside function
    
    
    // return function generateOTP(mobileNo){
    return function (mobileNo){
    // inner function 

    console.log(username, password, mobileNo);        
    // business logic to generate OTP 


    console.log("business logic to generate OTP");
    }
}

login('user1','pass1','ABCDEF')('9595656565');


