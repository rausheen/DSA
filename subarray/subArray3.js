function maxSumSubArray(arr) {
    let maxsum = 0;
    let curretsum = 0;
    let start = 0,end =0,tempStart=0;
    for(let i =0;i<arr.length;i++){
        if (curretsum+arr[i]<arr[i]) {
            curretsum=arr[i];
            tempStart=i;
        }
        else{
            curretsum=curretsum+arr[i];
        }
        if (curretsum>maxsum){
            maxsum=curretsum;
            start=tempStart;
            end=i;
        }
    }
    console.log("max subarry sum:", maxsum);
    console.log("subarray: ", arr.slice(start,end+1));
}
let arr=[-2,1,-3,4,-1,2,1,-5,4];
maxSumSubArray(arr);