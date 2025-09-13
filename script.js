const display = document.getElementById('display');


function appendValue(value) {
display.value += value;
}


function clearDisplay() {
display.value = '';
}


function calculateResult() {
try {
if (display.value.trim() === '') return;
display.value = Function('return ' + display.value)();
} catch (error) {
display.value = 'Error';
}
}