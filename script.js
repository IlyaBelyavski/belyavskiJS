const inputName = document.getElementById("inputName");
const inputNumber = document.getElementById("inputNumber");
const inputArray = document.getElementById("inputArray");
const inputBracket = document.getElementById("inputBracket");
const outputText = document.getElementById("outputText");
const outputNumber = document.getElementById("outputNumber");
const outputArray = document.getElementById("outputArray");
const outputBracket = document.getElementById("outputBracket");
const submitText = document.getElementById("submitText");
const submitArray = document.getElementById("submitArray");
const submitNumber = document.getElementById("submitNumber");
const submitBracket = document.getElementById("submitBracket");

const NUMBER_LIMIT = 7
const EXPECTED_NAME = 'John'


const greetByNumber = (num) => {
    if (num > NUMBER_LIMIT) return 'Hello'
    else return 'This number is too small'
}

const greetByName = (name) => {
    if (name === EXPECTED_NAME) return `Hello, ${name}`
    else return 'There is no such name'
}


const getMultiplesOfThree = (array) => {
    return array.filter(num => num % 3 === 0)
}

const isClosedBracket = (char) => {
    return [')', '}', ']'].indexOf(char) > -1
}


const isBracketSequenceValid = (bracket) => {
    let stack = []
    let brackets = {
        ')': '(',
        '}': '{',
        ']': '[',
    }

    for (let i = 0; i < bracket.length; i++) {
        const current = bracket[i]

        if (isClosedBracket(current)) {
            if (brackets[current] !== stack.pop()) return false
        } else {
            stack.push(current)
        }
    }
    return stack.length === 0
}


submitText.addEventListener('click', () => {
    const name = inputName.value.trim();
    const nameGreeting = greetByName(name);
    outputText.textContent = `${nameGreeting}`;
} )

submitNumber.addEventListener('click', () => {
    const number = parseInt(inputNumber.value);
    if (isNaN(number)) {
        outputNumber.textContent = 'Please enter a number';
        return;
    }
    const numberGreeting = greetByNumber(number);
    outputNumber.textContent = `${numberGreeting}`;
} )

submitArray.addEventListener('click', () => {
    const array = inputArray.value.split(',').map(item => Number(item.trim()));
    if (inputArray.value.trim() === '' || array.some(item => isNaN(item))) {
        outputArray.textContent = 'Please enter numbers separated by commas';
        return;
    }
    const multiples = getMultiplesOfThree(array);
    outputArray.textContent = `${multiples.join(', ')}`;
});

submitBracket.addEventListener('click', () => {
    const sequence = inputBracket.value.trim();
    const isValid = isBracketSequenceValid(sequence);
    outputBracket.textContent = isValid ? 'Correct' : 'Incorrect';
});