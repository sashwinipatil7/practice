// let arr =[[1,2,3],[4,5,6],[7,8,9]];
// for(var i =0;i<3;i++){
//     let sum = '';
//     for(var j=0;j<3;j++);
//     sum+=arr[i][j]+"";

// }
// console.log(sum);


let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
let sum = '';

for (var i = 0; i < 3; i++) {
    for (var j = 0; j < 3; j++) {
        sum += arr[i][j] + " ";
    }
}

console.log(sum); // Output: "1 2 3 4 5 6 7 8 9 "