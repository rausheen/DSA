// using for loop
// time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
    
// }




// using for..of loop
// time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// for(let fruit of arr){
//     console.log(fruit);
    
// }

// using for..in loop
// time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// for(let index in arr){
//     console.log(arr[index]);
    
// }

// //using forEach loop
// //time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// arr.forEach((fruit)=>{
//     console.log(fruit);
    
// })


// //using forEach loop
// //time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// arr.map((fruit)=>{
//     console.log(fruit);
    
// })



// //using while loop
// //time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// let i=0;
// while(i<arr.length){
//     console.log(arr[i]);
//     i++;
    
// }



// using do while loop
// time complexity O(n)
// let arr=["Apple","Banana","Cherry","Orange","Kiwi"];
// let i=0;
// do{
//     console.log(arr[i]);
//     i++;
    
// }
// while(i<arr.length)


// using Array.from() with forEach
// time complexity O(n)
// let str="Hello Students";
// Array.from(str).forEach(char=>console.log(char))


// using entries() with for...of loop
// time complexity O(n)
let arr=[10,20,30,40,50];
for(let [index,element] of arr.entries()){
    console.log(index,element);
    
}
