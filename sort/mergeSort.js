// Main merge sort function - divides array recursively
function mergeSort(arr) {
    // Base case: array with 0 or 1 element is already sorted
    if (arr.length <= 1) {
        return arr;
    }       
    // Find middle index to split array
    const mid = (arr.length / 2);
    // Split left half from start to middle
    const left = arr.slice(0, mid);
    // Split right half from middle to end
    const right = arr.slice(mid);    
    // Recursively sort both halves and merge them
    return merge(mergeSort(left), mergeSort(right));
}

// Merge function - combines two sorted arrays into one sorted array
function merge(left, right) {
    // Initialize result array to store merged elements
    const result = [];
    // Pointer for left array
    let i = 0;
    // Pointer for right array
    let j = 0;
    
    // Compare elements from both arrays and add smaller one to result
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            result.push(left[i]);
            i++;
        }                       
        else {
            result.push(right[j]);
            j++;
        }
    }
    // Append remaining elements from left array (if any)
    // Then append remaining elements from right array (if any)
    return result.concat(left.slice(i)).concat(right.slice(j));
}           

// Test array
const arr = [8, 3, 5, 1, 7, 6, 2, 4];
// Call mergeSort and store result
const sortedArray = mergeSort(arr);
// Output: [1, 2, 3, 4, 5, 6, 7, 8]
console.log(sortedArray);

// Time complexity: O(n log n) - n comparisons, log n levels