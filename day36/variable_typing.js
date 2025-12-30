// Variable typing :
   

    let r = 10; 
    console.log(typeof r);

    r = "Hello Javascript";
    console.log(typeof r);

    c = [1,2,3];
    console.log(typeof c);

    a = false;
    console.log(typeof a);

    // Type Coercion or Variable Coercion :
    // The process of changing the type of data after the operation is called as Type Coercion or Variable Coercion.
    // This process is done by JS engine.
    // There are two types of Type Coercion :
    //     1. Implicit Coercion ==> done by JS engine by default 
    //     2. Explicit Coercion ==> we need to use built in method to convert type of data.


    // 1. Implicit Coercion
    var b = "107" + 150;
    console.log(b) //  number will be converted to string type.

    var c = false + 2;
    console.log(c); // bollean value will be converted to number type.

    let d = 5 - false - 4;
    console.log(d); // 3 ==> bollean value will be converted to number type.


    // 2. Explicit Coercion 
    var e = "104";
    console.log(typeof e);
    let res1 = Number(e);
    console.log(res1);
    console.log(typeof res1);

    var f = 50;
    let res2 = String(f);
    console.log(typeof res2);

    var g = 1;
    let res3 = Boolean(g);
    console.log(res3);
    console.log(typeof res3);

    
