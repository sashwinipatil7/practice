var stu = {
    name : 'Radhika',
    education :'bsc',
    dept :'comp',
    institute :'shivaji univercity',
    marks :[ 65,76,98,56,95,76,87],
    getAllMarks : function (){

    } ,
    getbiodata : function (){
        return "this is the details biodata of the student"
    
    }
};
//create the object
let try1 =  {};
let try3 =  {};
try1.username ="radhika patil";
try3.email = "radhika@gmail.com";
//assign
//let try2 = Object.assign(try1,try3);
//get key
let Object = {
    name : "shivani patil",
    email: "shivani@gmail.com",
    mobile:"7654328980",
}
let try4 =Object.keys(Object);
console.log(try4);
//get value
console.log(Object.values(Object));
//seal
//only read & update
//we can not create or delete data
let try5 = Object.seal;
console.log("update");
object.name = "sakshi";
//freeze
//only read the data
let try6 = Object.freeze(Object);
console.log(Object);
object.name ="sakshi";
console.log(Object);
