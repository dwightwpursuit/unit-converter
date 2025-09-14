// --- Conversion Factors ---
// 1 mile is approximately 1.60934 kilometers
const MILES_TO_KM = 1.60934;
// 1 kilometer is approximately 0.621371 miles
const KM_TO_MILES = 0.621371;

// --- Get references to our HTML elements ---
const convertBtn = document.getElementById('convertBtn');
const inputValueEl = document.getElementById('inputValue');
const conversionTypeEl = document.getElementById('conversionType');
const resultEl = document.getElementById('result');

// --- Listen for a click on the button ---
convertBtn.addEventListener('click', () => {
    // 1. Get the values from the input fields
    const valueToConvert = parseFloat(inputValueEl.value);
    const conversion = conversionTypeEl.value;

    // 2. Check if the input is a valid number
    if (isNaN(valueToConvert)) {
        resultEl.textContent = "Please enter a valid number!";
        return; // Stop the function here
    }

    let convertedValue;
    let resultText;

    // 3. Perform the correct calculation based on the dropdown selection
    if (conversion === 'kmToMi') {
        convertedValue = valueToConvert * KM_TO_MILES;
        resultText = `${valueToConvert} km = ${convertedValue.toFixed(2)} miles`;
    } else if (conversion === 'miToKm') {
        convertedValue = valueToConvert * MILES_TO_KM;
        resultText = `${valueToConvert} miles = ${convertedValue.toFixed(2)} km`;
    }

    // 4. Display the final result on the page
    resultEl.textContent = resultText;
});