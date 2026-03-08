// maximum sum subArray(kadane's algorithm)

function maxSumSubArray(arr){
    let maxsum = 0;
    let curretsum = 0;

    for (let num of arr){
        curretsum=Math.max(num,curretsum+num);
        maxsum=Math.max(maxsum,curretsum);
    }
    return maxsum;
}
let arr=[-2,1,-3,4,-1,2,1,-5,4,7];
console.log(maxSumSubArray(arr));