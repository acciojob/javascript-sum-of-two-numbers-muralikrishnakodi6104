let input1 = prompt("Enter the first number:");  
let input2 = prompt("Enter the second number:"); 

let x = Number(input1)
let y = Number(input2)

if(input1.trim() === "" || input2.trim() === "" || isNaN(num1) || isNaN(num2)){
	alert(`Invalid input. Please enter a valid number.`);
}
else{
	let sum = x + y
	alert(`The sum of ${input1} and ${input2} is  ${x}`);
}



// Write your code here and print the output using alert function
