// find if two numbers in a sorted array add upto a given target

function twoSumSorted(arr,target) {
    let left=0,right=arr.length-1;
    while (left<right) {
        let sum=arr[left]+arr[right];
        if (sum===target) return [arr[left],arr[right]];
        else if(sum<target) left++;
        else right--;
    }
    return[];
}

let arr=[1,2,3,4,5];
let targetSum=6;
console.log(twoSumSorted(arr,targetSum));


// two poniter basically left and right 