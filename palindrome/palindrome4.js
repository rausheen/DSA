//find longest substring without repeating characters


function longestSubstring(string) {
    const str=string.split("");

    let maxlen = 0;
    let start = 0;
    let map = new Map();

    for(let i=0; i<string.length; i++){
        if (map.has(string[i])) {
            start = Math.max(start,map.get(string[i])+1);
        }
        map.set(string[i],i);
        maxlen = Math.max(maxlen,i-start+1);
    }
    return maxlen;
}

let str="abcabcabced";
console.log(longestSubstring(str));