//1. Object level inheritance:
//     Here we can access the methods and properties of parent object into child object.


    // parent object 
    let stud = {
        name:"radhika",
        age:24,
        Education:"Engg",
        getDetails:function (){
            return this.name + " " + this.age;
        }
    }

    // child object 
    let globalObject = {
        address: "Pune",
        __proto__:stud
    } 

    // console.log(stud);
    console.log(globalObject.address);
    console.log(globalObject.Education);
    console.log(globalObject.getDetails());

    // Not possible to access in reverse direction
    console.log(stud.address);