// var stud = {
//     name:'alex',
//     age:24,
//     education:'Engg',
//     dept:'Comp',
//     instituteName:'SNDT-UNIVERCITY',
//     marks:[65,55,98,70,89],
//     getAllMarks: function (){
//         return "95%";
//     },
//     getBiodata: function (){
//         return "This is the detail biodata of the student"
//     }
// };

// // Below operations we can perform on the object

// // 1. Reading the object.
//      var arr = [1,2,3,4,5];
//     console.log(arr[6]);

//      console.log(stud);
//      // to read the object data we have two options.
//     // A . dot notation :
//             // console.log(stud.name);
//             // console.log(stud.instituteName);
//             // console.log(stud.getBiodata());
//             // console.log(stud.marks[2]);

//     // B. Square Bracket notation:
//             // console.log(stud['dept']);
//             // console.log(stud['gender']); // undefined
//             // console.log(stud['getAllMarks']());

// // 2. Create or Add the properties to the object
//     // var arr = [1,2,3,4,5];
//     // arr[5] = 10;
//     // console.log(arr);

//     stud.address = "Pune";
//     stud['pincode']='411057';
//     // stud['mobile number'] = '908446665';
//     stud.overAllPerformanance = function (){
//         return "overall performanance is good";
//     }
//     // console.log(stud.overAllPerformanance());

// //3. Update or Modify the object :
//     // var arr = [1,2,3,4,5];
//     // arr[0] = 10;
//     // console.log(arr);

//     stud.address = "Mumbai";
//     stud['age']= 28;
//     // console.log(stud);

// // 4. Delete the object data:

//     delete stud.address;
//     delete stud['age'];
//     delete stud.overAllPerformanance;
//     // console.log(stud);
    
//     // to delete perticular subrecord  
//     // stud.marks.splice(2,1);
//     // console.log(stud.marks);

//     // Nested Object
//     var stud1 ={
//         name:'Alex',
//         age:24,
//         address:{
//             streetName:'ABC',
//             city:'Pune',
//             pincode:'411057',
//             post:[45,48,50]
//         }
//     }

//     console.log(stud1);
//     console.log(stud1.address.pincode);
//     console.log(stud1.address.post);
//     console.log(stud1.address.post[2]);
//     var res = stud1.address.city.toUpperCase();
//     console.log(stud1);


//sort 
// let arr4 =[4,"sunil","prakash",9,8];
// arr3=arr4.sort();
// console.log(arr3);
// console.log(arr4);
// const people = [
//     { name: 'Alice', age: 30 },
//     { name: 'Bob', age: 20 },
//     { name: 'Charlie', age: 25 }
//   ];
  
//   people.sort((a, b) => a.age - b.age);
//   console.log(people);
//   // Sorted by age: Bob, Charlie, Alice
const users = [
    { name: 'Alice', isAdmin: false },
    { name: 'Bob', isAdmin: true },
    { name: 'Charlie', isAdmin: false }
  ];
  
  const hasAdmin = users.some(user => user.isAdmin);
  console.log(hasAdmin); // true
  