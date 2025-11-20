let current = '';
let previous = null;
let operation = null;
const display = document.getElementById('display');

function appendNumber(n) {
    if (n === '.' && current.includes('.')) return;
    if (current === '0' && n !== '.') current = n;
    else current = current + n;
    updateDisplay();
}

function setOperation(op) {
    if (current === '' && previous !== null) {
        operation = op;
        return;
    }
    if (previous === null) {
        previous = parseFloat(current) || 0;
    } else {
        const result = compute(previous, parseFloat(current || '0'), operation);
        if (result === null) { display.value = 'Error'; clearAll(); return; }
        previous = result;
    }
    operation = op;
    current = '';
    updateDisplay();
}

function calculateResult() {
    if (operation === null || current === '') return;
    const result = compute(previous, parseFloat(current), operation);
    if (result === null) {
        display.value = 'Error';
        clearAll();
        return;
    }
    current = String(result);
    previous = null;
    operation = null;
    updateDisplay();
}

function compute(a, b, op) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? null : a / b;
        default: return b;
    }
}

function clearDisplay() {
    clearAll();
    updateDisplay();
}

function clearAll() {
    current = '';
    previous = null;
    operation = null;
}

function deleteLast() {
    if (current.length > 0) {
        current = current.slice(0, -1);
        updateDisplay();
    }
}

function updateDisplay() {
    display.value = current !== '' ? current : (previous !== null ? previous : '');
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    }
    
    else if (key === '.') {
        appendNumber('.');
    }
    
    else if (key === '+' || key === '-' || key === '*' || key === '/') {
        setOperation(key);
    }
    
    else if (key === 'Enter' || key === '=') {
        calculateResult();
    }
   
    else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    }
    else if (key === 'Backspace') {
        deleteLast();
    }
});