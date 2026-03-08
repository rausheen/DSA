// find duplicate characters

function findDuplicate(str) {
    let frequency={};
    let result={};
     
    for (let char of str) {
        frequency[char]=(frequency[char] || 0)+1;
        console.log(frequency);
        console.log('-------------');


        
    }
    for(let char in frequency){
        if (frequency[char]>1) result[char]=frequency[char];
    }
    return result;
}

let str="compartmentalization";
console.log(findDuplicate(str));