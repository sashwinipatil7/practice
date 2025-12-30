
// 2. Method Overloading :  
     // Methods with same name with different number of arguments in same class. 

    //  Javascript does not support  Method overloading this is the main reason to call JS as Partial OOP language.
    class Person{


        constructor(){
            
        }
    
        getPersonDetails(){
            console.log("This is person details");
        }
    
        getPersonDetails(per1){
            return "This is person details with "+per1;
        }
    
        getPersonDetails(per1, per2){
            return "This is person details with per 1 "+per1+ " per2 details as "+per2;
        }
        
    
    }
    
    var per = new Person();
    console.log(per.getPersonDetails("Aman","vikram")); // this refers to third method
    console.log(per.getPersonDetails("Aman")); // this refers to second method .... but does not support
    console.log(per.getPersonDetails()); // this refer to first method .... but does not support