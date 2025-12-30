// //call method
// const person ={
//     country:"india",
//     fullname :function(dist,state){
//         return" my name is" ${this.fname} ${this.lname}

//     }
// }

var stud1 = {
    name:"ankush",
    age:24,
    education:"Engg",
    getBasicDetails:function (){
        return "Student Name is "+this.name + " and age is "+this.age + " and education is " +this.education;
    }
}

var stud2 = {
    name:"koushik",
    age:29,
    education:"Medical",
    getBasicDetails:function (){
        return "Student Name is "+this.name + " and age is "+this.age + " and education is " +this.education;
    }
}

var stud3 = {
    name:"ashwini",
    age:30,
    education:"Pharmacy",
    getBasicDetails:function (){
        return "Student Name is "+this.name + " and age is "+this.age + " and education is " +this.education;
    }
}


// console.log(stud1.getBasicDetails());
// console.log(stud2.getBasicDetails());
// console.log(stud3.getBasicDetails());

var globalObject = {
    location:"USA",
    getAllDetails: function(companyName, gender){
        console.log(companyName, gender);

        return this.name +" "+ this.age +" "+ this.education;
    },
    getLocation:function(){
        return this.location;
    }
}

// console.log(globalObject.getAllDetails("Infosys","Male"));


//call :
globalObject.getAllDetails.call(stud1, "TCS", "Male");
console.log(globalObject.getLocation());
globalObject.getAllDetails.call(stud2, "Infosys", "Male");
globalObject.getAllDetails.call(stud3, "Tech M", "Female");

// apply :
// globalObject.getAllDetails.apply(stud1, ["TCS", "Male"]);
// globalObject.getAllDetails.apply(stud2, ["Infosys", "Male"]);
// globalObject.getAllDetails.apply(stud3, ["Tech M", "Female"]);

// bind :
var fun1 = globalObject.getAllDetails.bind(stud1);
var fun2 = globalObject.getAllDetails.bind(stud2);
var fun3 = globalObject.getAllDetails.bind(stud3);

// console.log(fun1("Infosys","Male"));
console.log(fun2("Infosys","Male"));










































































console.log(fun1("Capgemini","female"));



