// palindrome checking

function isPalindrome(str) {
    let left=0,right=str.length-1;

    while (left<right) {
        if (str[left]!==str[right]) return false;
        left++;
        right--;
    }
    return true;
}

let str="mom";
let str1="racecar";
let str2="rausheen";

console.log(isPalindrome(str)); //true
console.log(isPalindrome(str1)); //true
console.log(isPalindrome(str2)); //false