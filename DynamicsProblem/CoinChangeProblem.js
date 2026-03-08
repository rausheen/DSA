function CoinChangeNumber(coins, amount, memo = {}) {
    //base coin

    if(amount === 0) return 0;
    if(amount < 0) return Infinity;

    if(memo[amount] !== undefined) return memo[amount];

    let minCoins = Infinity;
    for (let coin of coins) {
        console.log('coin', coin);

        let result = CoinChangeNumber(coins, amount - coin, memo);
        console.log('result', result)
        console.log('--------------')

        
        if(result !== Infinity) {
            minCoins = Math.min(minCoins, result + 1);
        }
    }
    return minCoins;
}

function getMinCoins(coins,amount) {
    let result=CoinChangeNumber(coins,amount);
    return result===Infinity?-1:result;
}
console.log(CoinChangeNumber([1,2,5],11));