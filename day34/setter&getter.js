// class Teacher {
//     age = 34;
//  constructor(fname,lname){
//     this .fname =fname;
//     this .lname =lname;

//  }  
//  //getter method
//  get fullname (){
//     return this .fname+" "+this.lname;
//  } 
//  //setter method
// set FullName (sunilsewale){
//     console.log(name);
//     this.fname=name.split(' ')[0];
//     this.lame =name.split(' ')[1];

// }
// var teacher1 =new teacher("sunil","sarthak");
// //getter used to get the class data
// console.log(teacher1.sunilsewale);N
// }
class Teacher {
    age = 34;

    constructor(fname, lname) {
        this.fname = fname;
        this.lname = lname;
    }

    // Getter method
    get fullname() {
        return this.fname + " " + this.lname;
    }

    // Setter method
    set FullName(name) {
        this.fname = name.split(' ')[0];
        this.lname = name.split(' ')[1]; // fixed 
    }

}  
var teacher1 = new Teacher("Arraya", "Sakshi");

// Using getter
console.log(teacher1.fullname); 


teacher1.FullName = "Arrya patil";
console.log(teacher1.fullname); 
