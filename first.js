// Question 1

let Current_Year = 2025;

let birthYear = prompt("Enter your birth year.");

age = Current_Year - birthYear;

console.log(age)

if(age >= 18 && age < 65)
{
    console.log("You can vote.");
}
else if(age >= 65)
{
    console.log("You are a senior citizen.");
}
else
{
    console.log("Your age is less than 18.")
}



