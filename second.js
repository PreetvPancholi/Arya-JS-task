// Question 2

let number = [1,2,3,4,5,6,7,8,9]
let sum = 0;
let avg = 0;

for(let i=0; i < number.length; i++)
{
    sum = sum + number[i];
    avg = sum / number.length;
}

console.log("The sum of all the numbers in the array is: ", sum);
console.log("The average of all the numbers in the array is: ", avg);