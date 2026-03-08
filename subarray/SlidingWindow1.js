//remove duplicates in a sorted array

function sortedArr(arr) {
    let first =0;
    let second =1;
    while (second<arr.length) {
        if(arr[first]!==arr[second]){
            first++;
            arr[first] = arr[second];
        }
        second++;
    }
    let newArr = arr.slice(0,first+1);
    return newArr;
}

let arr = [1,1,2,2,3,3,4,4];

console.log(sortedArr(arr));