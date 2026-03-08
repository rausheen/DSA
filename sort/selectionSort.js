// selection sort basically compair karta hain algorthims k bech mein.
// array ko 2 part mein divide karta hain ek sort array mein aur dusra unsorted array mein
// agrothim repeate karega aapne aapko aur select karega smallest ya laregest depending on shorting order.
//  element form the sorted part aur swap kar dega with the first unsorted elements.

function selectionSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }
    return arr;
}
let arr = [64, 25, 12, 22, 11];
console.log(selectionSort(arr));
//time complexity O(n^2)