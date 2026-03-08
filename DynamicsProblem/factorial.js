// function factorial(n) {
//     if(n===0 || n===1) return 1;
//     return n*factorial(n-1);
// }

// console.log(factorial(5));



// OR

function factorial(n) {
    const dp= new Array(n+1);
    dp[0]=1

    for(let i=1; i<=n; i++){
        dp[i] = i*dp[i-1];
    }
    return dp[n]
}
console.log(factorial(5));