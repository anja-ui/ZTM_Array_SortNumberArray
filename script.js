
// Question 1 part 1:
// Enter an array of numbers. The array will be sorted.
//
//----------------------------------------------------------------------------------------------------------------
// Initialisation
//----------------------------------------------------------------------------------------------------------------
//
const btnSort = document.querySelector('button');
//
//----------------------------------------------------------------------------------------------------------------
// gradiate functions
//----------------------------------------------------------------------------------------------------------------
//
sortInput = () => {
	const inputString = document.querySelector('#inp_array').value;

	// remove the outer brackets [] and turn the input string into an array
	let stringToSort = inputString.slice(1, -1);
	let arrayToSort = stringToSort.split(",");

	// get the longest element, make all elements the same same size (turns it into a string array), sort the array
	// and turn it back into a number array.
	let maxLength = Math.max(...arrayToSort.map(string => string.length));
	arrayToSort = arrayToSort.map(string => string.padStart(maxLength, '0'));
	arrayToSort.sort();
	const sortedNumberArray = arrayToSort.map(element => Number(element));

	const outputStringArray = [];
	let groupingArray = [sortedNumberArray[0]];

	let arrayLength = sortedNumberArray.length;
	for(let i=0; i<arrayLength; i++){
		if(sortedNumberArray[i] === sortedNumberArray[i+1]){		
			groupingArray.push(sortedNumberArray[i+1]);
		}else{
			(groupingArray.length === 1)? outputStringArray.push(groupingArray[0]) : outputStringArray.push(groupingArray)
			groupingArray = [sortedNumberArray[i+1]];
		}
	}
	const outputString = document.querySelector('#out_array');
	outputString.textContent = JSON.stringify(outputStringArray);
}
//
//----------------------------------------------------------------------------------------------------------------
// Listeners
//----------------------------------------------------------------------------------------------------------------
//
btnSort.addEventListener('click', sortInput);
