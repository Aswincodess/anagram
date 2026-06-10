let str1 = "listen";
let str2 = "silent";

let word1 = str1.split("").sort().join("");
let word2 = str2.split("").sort().join("");

if(word1 === word2){
    console.log("Anagram");
}
else{
    console.log("Not Anagram");
}
