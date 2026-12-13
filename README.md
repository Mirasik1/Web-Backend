# Assignment 1: BMI Calculator

This project is a simple BMI calculator built with Node.js and Express.

## GET /

The GET route returns the HTML page with a form where the user can enter their weight and height.

## POST /calculate-bmi

The POST route receives the weight and height from the form, validates the input, and calculates BMI using the formula:

`BMI = weight / height^2`

Weight is measured in kilograms and height in meters. If height is entered in centimeters, the server converts it to meters. The calculated BMI and its category are displayed on the web page.

## BMI Scale

The page displays a color-coded BMI scale from 10 to 40 with a pointer indicating the calculated BMI.

| Category | BMI | Color |
| --- | --- | --- |
| Underweight | Below 18.5 | Blue |
| Normal weight | 18.5 to below 25 | Green |
| Overweight | 25 to below 30 | Yellow |
| Obese | 30 and above | Red |
