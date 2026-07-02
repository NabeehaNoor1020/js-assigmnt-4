
var output = document.querySelector(".multiplication p");

var selectedOption = +prompt(
"What would you like to do?\n\n" +
"1. Forward Counting\n" +
"2. Reverse Counting\n" +
"3. Multiplication Table Generator\n\n" +
"Enter the number of your choice:"
);

if (selectedOption === 1) {

    var start = +prompt("Enter starting number:");
    var end = +prompt("Enter ending number:");

    for (var i = start; i <= end; i++) {
        output.innerHTML += i + " ";
    }

}
else if (selectedOption === 2) {

    var start = +prompt("Enter starting number:");
    var end = +prompt("Enter ending number:");

    for (var i = start; i >= end; i--) {
        output.innerHTML += i + " ";
    }

}
else if (selectedOption === 3) {

    var table = +prompt("Enter table number:");
    var limit = +prompt("Enter limit:");

    for (var i = 1; i <= limit; i++) {
        output.innerHTML += table + " x " + i + " = " + (table * i) + "<br>";
    }

}
else {

    output.innerHTML = " Invalid Choice! Please refresh the page and try again.";

}
