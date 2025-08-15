// Question 3

//reverse
let str = "Hello";
let rev_str = "";

// console.log(str + str.length)
// console.log(rev_str + rev_str.length)



for (let i = str.length - 1; i >= 0; i--) {
    rev_str += str[i]; 
}

console.log(rev_str);


// Palindrome

let str2 = "madam";
let isPalindrome = true;

for(let i = 0 ; i < str2.length/2; i++) 
{
    if(str2[i] != str2[str2.length - 1 - i]) 
    {
        isPalindrome = false;
        break;
    }
}

if(isPalindrome) {
    console.log("Palindrome");
} else {
    console.log("Not a palindrome");
}

//Count Vowels

let str3 = "HEllo WOrld";
let count = 0;
for (let i = 0; i < str3.length; i++) 
{
    if (str3[i] == 'a' || str3[i] == 'e' || str3[i] == 'i' || str3[i] == 'o' || str3[i] == 'u' || str3[i] == 'A' || str3[i] == 'E' || str3[i] == 'I' || str3[i] == 'O' || str3[i] == 'U')
    {
        count++;
    }
}

console.log("Vowels count is " + count);