// //calculate the sum of number in array/
// // /

// var Function SumArray (ar)
// {
//     let Sum =0;
//     for(let i =0;i<ar.length;i++)
//     {
//         sum+=ar[i];

//     }
//     return Sum;

// }
// letar=[2,3-1,6,7,91,23,10,5,8,77,54,76];
// let Sum =Sum Array(ar);
// console.log(Sum);Skip to content
// You said:
// //calculate the sum of number in array/
// // /

// var Function SumArray (ar)
// {
//     let Sum =0;
//     for(let i =0;i<ar.length;i++)please find error 
//     {
//         sum+=ar[i];

//     }
//     return Sum;

// }
// letar=[2,3-1,6,7,91,23,10,5,8,77,54,76];
// let Sum =Sum Array(ar);
// console.log(Sum);//
// Calculate the sum of numbers in an array

function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

let ar = [2, 3, -1, 6, 7, 91, 23, 10, 5, 8, 77, 54, 76];
let sum = sumArray(ar);
console.log(sum);
