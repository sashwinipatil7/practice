// // //even and od numbers
// // for(let i=0;i<=10;i++)
// // {
// //     if(i%2==0)
// //       console.log("even number",i);
// //     else
// //       //console.log("odd number",i);  
// // }
// // //numbers are equal or greatest

// // var a = 100;
// // var b = 80;
// // if(a==b){
// //     //console.log("numbers are equal");
// // }
// // else if(a>b)
// //     //console.log(a+"number is greatest");
// // else
// //    // console.log(b+"number is greatest");


//     // //sum of number

//     // let sum1 =0;
//     // let from =2;
//     // let additionUpto =10;
//     // for(i=from;i<=additionUpto;i++){
//     //     sum1+=i;

//     // }
//     // console.log(sum1);



//     let str = "Hello World!";
// let _str = "";
// for(let i=0; i<str.length;i++){
//     if(i%2 ===0){
//         _str += str[i].toUpperCase()
//     }else{
//        _str += str[i]
//     }
// }
// console.log(_str)



// let ar = [1, 2, 3];
// let ar2 = reverseArray(ar);
// console.log(ar2);

// function reverseArray(ar)
// {
//     let ar2 = [];
    
//     for(let i = ar.length - 1; i >= 0; i--)
//     {
//         ar2.push(ar[i]);
//     }
    
//     return ar2;
// }

let num = 25;
if(num%2===0){
    console.log(num+"is even");
}else{
    console.log(num+"is odd");
}