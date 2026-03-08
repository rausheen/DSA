//array can insert data in the start, in the end and in the middle 


//insert in the end
//time compleixty is O(1)
// let arr=[1,2,3,4,5];
// console.log("Before",arr);
// console.log("-----------------------");

// arr.push(6);
// console.log("After",arr);


// //insert at the start
// //time compleixty is O(n)
// let arr=[1,2,3,4,5];
// console.log("Before",arr);
// console.log("-----------------------");
// arr.unshift(6);
// console.log("After",arr);



//insert in the middle
//time compleixty is O(n)
// let arr=[1,2,3,4,5];
// console.log("Before",arr);
// console.log("-----------------------");
// arr.splice(3,0,"Hello");
// console.log("After",arr);


//using spread operator
//time compleixty is O(n)
// let arr=["Maybach","Porsche","BMW","Roll Royce","Pagani"];
// let newarr=[...arr.slice(0,1),"Mercedes",...arr.slice(1)];
// console.log(newarr);


//using concat operator
//time compleixty is O(n)
let arr=[1,2,3,4,5];
let newarr=arr.concat(6);
console.log(newarr);


                                                                         
