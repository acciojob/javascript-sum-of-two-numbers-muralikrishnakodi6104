var input1 = prompt("Enter the first number:");  
var input2 = prompt("Enter the second number:"); 

var x = Number(input1)
var y = Number(input2)

if(input1.trim() === "" || input2.trim() === "" || isNaN(x) || isNaN(y)){
	alert(`Invalid input. Please enter a valid number.`);
}
else{
	var sum = x + y
	alert(`The sum of ${x} and ${y} is  ${sum}`);
}



// Write your code here and print the output using alert function
