//reverse a string methods 2 mainually using two pointer method 2

function reverseString(str) {
    let arr=str.split("");
    let left=0,right=str.length-1;

    while(left<right){
        let temp=arr[left];
        // arr[left]=arr[right];
        // arr[right]=temp;
          
        //OR
        [arr[left],arr[right]]= [arr[right],arr[left]]
        left++;
        right--;
    }
    return arr.join("");
}

let str="hello";
console.log(reverseString(str));