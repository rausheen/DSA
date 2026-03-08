//max sum of k consecutive elements

function maxSumSubArray(arr,k){
    let maxsum=0;
    for (let i=0;i<=arr.length-k;i++) {
        let sum=0;
        for (let j=i;j<i+k;j++){
             sum += arr[j];
        }
        maxsum= Math.max(maxsum,sum);
        
    }
    return maxsum;
}
let arr=[2,3,4,1,5,6,3];
let k = 3;
console.log(maxSumSubArray(arr,k));