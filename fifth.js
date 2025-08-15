// Question 5

let arr = [];

function add()
{
    console.log("Enter the element you want to add to the array.");
    let element = prompt("Enter the element:");
    arr.push(element);

    console.log(element + " has been added to the array.");
}

function remove()
{
    console.log("Chose the value you want to remove from the array.");
    let element = prompt("Enter the element to remove:");
    let index = arr.indexOf(element);
    if (index > -1) 
    {
        arr.splice(index, 1);
        console.log(element +" has been removed from the array.");
    } 
    else 
    {
        console.log(element + " has been removed from the array.");
    }


}

function display()
{
    console.log("Current array: ", arr);
    
}



console.log("Choose one for the following options.\n 1. Add an element to the array\n 2. Remove an element from the array\n 3. Display the array\n 4. Quit the loop");

let choice = parseInt(prompt("Enter your choice(from 1/2/3/4):"));

while (choice !== 4) {
    switch (choice) {
        case 1:
            add();
            console.log("Choose one for the following options.\n 1. Add an element to the array\n 2. Remove an element from the array\n 3. Display the array\n 4. Quit the loop");
            break;
        case 2:
            remove();
            console.log("Choose one for the following options.\n 1. Add an element to the array\n 2. Remove an element from the array\n 3. Display the array\n 4. Quit the loop");
            break;
        case 3:
            display();
            console.log("Choose one for the following options.\n 1. Add an element to the array\n 2. Remove an element from the array\n 3. Display the array\n 4. Quit the loop");
            break;
        default:
            console.log("Invalid choice. Please try again.");
    }
    choice = parseInt(prompt("Enter your choice:"));
}

