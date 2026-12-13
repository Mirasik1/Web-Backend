const express = require('express')
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function renderPage(resultHtml = '') {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>BMI Calculator</h1>
            <form action="/calculate-bmi" method="POST" id="bmiForm">
                <div class="form-group">
                    <label for="weight">Weight (kg):</label>
                    <input type="number" step="0.1" id="weight" name="weight" placeholder="e.g., 70" required>
                </div>
                <div class="form-group">
                    <label for="height">Height (m or cm):</label>
                    <input type="number" step="0.01" id="height" name="height" placeholder="e.g., 1.75 or 175" required>
                </div>
                <button type="submit">Calculate BMI</button>
            </form>
            
            ${resultHtml}
        </div>

        <script>
            document.getElementById('bmiForm').addEventListener('submit', function(e) {
                const weight = parseFloat(document.getElementById('weight').value);
                const height = parseFloat(document.getElementById('height').value);
                if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
                    e.preventDefault();
                    alert('Please enter valid positive numbers for weight and height.');
                }
            });
        </script>
    </body>
    </html>
    `;
}


app.get('/', (req, res) => {
    res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    let height = parseFloat(req.body.height);
    const minBmi = 10;
    const maxBmi = 40;


    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        const errorHtml = `<div class="result error">Invalid input! Weight and height must be positive numbers.</div>`;
        return res.status(400).send(renderPage(errorHtml));
    }


    if (height > 3) {
        height /= 100;
    }

    const bmi = weight / (height * height);
    const roundedBmi = bmi.toFixed(1);
    const position = Math.max(0, Math.min(100, (bmi - minBmi) / (maxBmi - minBmi) * 100));
    let category = '';
    let colorClass = '';


    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        colorClass = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        colorClass = 'overweight';
    } else {
        category = 'Obese';
        colorClass = 'obese';
    }


    const resultHtml = `
        <div class="result ${colorClass}">
            <p>Your BMI is <strong>${roundedBmi}</strong></p>
            <p>Category: <strong>${category}</strong></p>
            <div class="bmi-scale">
            <div class="bmi-marker" style="left: ${position}%"></div></div>
        </div>
    `;

    res.send(renderPage(resultHtml));
});

app.listen(3000);
