// function factorialNum(n){
//     let result = 1;
//     for(let i=1;i<=n;i++){
//         result = result * i;
//     }
//     return result;
// }

// console.log(factorialNum(5));


function recursiveNum(n){
    if(n === 0 || n === 1) return 1;
    return n * recursiveNum(n-1);
}

console.log(recursiveNum(5));