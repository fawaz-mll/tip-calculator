const billAmountInput = document.getElementById('bill-amount');
const calculateBtn = document.getElementById('calculate-btn');
const tipAmountSpan = document.getElementById('tip-amount');
const totalAmountSpan = document.getElementById('total-amount');

calculateBtn.addEventListener('click', () => {

    const billValue = billAmountInput.value;

    if (billValue === '' || billValue <= 0) {
        alert('Please enter a valid bill amount.');
        return;
    }

    const bill = parseFloat(billValue);

    const tipPercentage = 0.15;

    const tip = bill * tipPercentage;
    const total = bill + tip;

    tipAmountSpan.textContent = tip.toFixed(2);
    totalAmountSpan.textContent = total.toFixed(2);
});