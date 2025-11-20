function countDigit(n){
    let count = 0;

    while(n > 0){
        count++;
        n = Math.floor(n/10);
    }
}