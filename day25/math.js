//
    // var math1 = new Math(); // invalid in JS. 
    // var obj = new Object();

     //round to nearest integer value
     console.log(Math.round(-5.4)); // -5
     console.log(Math.round(6.8)); // 7

    // math.floor -- round down to lowest interger value
     console.log(Math.floor(3.8)); // 3
     console.log(Math.floor(6.9)); // 6

    // math.ceil -- round up
     console.log(Math.ceil(6.9)); // 7 /6 nantar1+
     console.log(Math.ceil(7.1)); // 8

    // math.trunc -- remove decimals 

     console.log(Math.trunc(7.9)); // 7
     console.log(Math.trunc(-8.5)); // -8

    // generate random number 
     console.log(Math.random()); // generate random number from 0 to 1.

    // square root of number 
     console.log(Math.sqrt(4)); // 2 =(2*2)

    // exponent
     console.log(Math.pow(6,3)); // 6^3==>216=6*6*6

    // min 
    console.log(Math.min(5,3,18,51,69)); // 3 small
    // max 
    console.log(Math.max(28,33,17,57,68)); // 68 big

    // abs
    console.log(Math.abs(-81.55)); // return a positive absolute value
                                   //remove-symbol&.(dot)


                                   const users = [
                                    { name: 'Alice', isAdmin: false },
                                    { name: 'Bob', isAdmin: true },
                                    { name: 'Charlie', isAdmin: false }
                                  ];
                                  
                                  const hasAdmin = users.some(user => user.isAdmin);
                                  console.log(hasAdmin); // true
                                  
