// function naturalNum(n){
//     let sum =0;
//     for(let i=0;i<=n;i++)
//     {
//        sum = sum + i;
//     }
//     return sum;

// }

// console.log(naturalNum(20));


function natural(n){
    return n* (n+1) / 2 ;
}

console.log(natural(10));


function naturalRec(n){
    if(n<=0) return 0;
    return n + naturalRec(n-1);
}