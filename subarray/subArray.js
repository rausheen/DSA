// find subarray of all elements

function allSubArray(arr) {
    let n=arr.length;
    for (let i = 0; i<n; i++){
        for( let j = 1; j<n; j++){
            console.log(arr.slice(i,j+1));
        }
    }
}

let arr=[1,2,3];
allSubArray(arr)

//time complex city 0rder of n squre 0(n2)