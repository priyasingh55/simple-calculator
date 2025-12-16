// step 1 get all buttons
const numbers = document.querySelectorAll('.number');
const operators = document.querySelectorAll('.operator');
const equalsBtn = document.querySelector('.equals');
const clearBtn = document.querySelector('.clear');
const deleteBtn = document.querySelector('.delete');
const previousDisplay = document.querySelector('.previous');
const currentDisplay = document.querySelector('.current');

// step 2 define current previous state and operator
let currentNumber = '0';
let previousNumber = '';
let operator = '';

// step 3 add number

function addNumber(number) {
  if (currentNumber === '0') {
    currentNumber = number;
  } else {
    currentNumber = currentNumber + number;
  }
}

numbers.forEach((button) => {
  button.addEventListener('click', () => {
    addNumber(button.textContent);
    display();
  });
});

// step 4 choose operator
function chooseOperator(op) {
  if (previousNumber !== '') {
    calculate();
  }
  operator = op;
  previousNumber = currentNumber + ' ' + op;
  currentNumber = '';
}

operators.forEach((button) => {
  button.addEventListener('click', () => {
    chooseOperator(button.textContent);
    display();
  });
});

// calculate function
function calculate() {
  let previous = parseFloat(previousNumber);
  let current = parseFloat(currentNumber);

  let result = 0;
  // console.log(result);

  switch (operator) {
    case '+':
      result = previous + current;
      break;

    case '-':
      result = previous - current;
      break;

    case '*':
      result = previous * current;
      break;

    case '/':
      result = previous / current;
      break;
    default:
      break;
  }
  currentNumber = result;
  if (result == 'Infinity') {
    currentNumber = '0';
  }
  previousNumber = '';
}

// display function

function display() {
  previousDisplay.textContent = previousNumber;
  currentDisplay.textContent = currentNumber;
}

equalsBtn.addEventListener('click', () => {
  calculate();
  display();
});

//delete function
deleteBtn.addEventListener('click', () => {
  currentNumber = currentNumber.toString();

  if (currentNumber.length === '1') {
    currentNumber = '0';
  } else {
    currentNumber = currentNumber.slice(0, -1);
  }

  display();
});

//clear function
clearBtn.addEventListener('click', () => {
  currentNumber = '0';
  previousNumber = '';
  operator = undefined;

  display();
});
