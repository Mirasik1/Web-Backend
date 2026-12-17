# Assignment 1: BMI Calculator

## GET /

The GET route returns the HTML page with a form where the user can enter their weight and height.

## POST /calculate-bmi

The POST route receives the weight and height from the form, validates the input, and calculates BMI using the formula:

`BMI = weight / height^2`

## BMI Scale

The page displays a color-coded BMI scale from 10 to 40 with a pointer indicating the calculated BMI.

| Category | BMI | Color |
| --- | --- | --- |
| Underweight | Below 18.5 | Blue |
| Normal weight | 18.5 to below 25 | Green |
| Overweight | 25 to below 30 | Yellow |
| Obese | 30 and above | Red |

## Step 1

I initizialized npm and downloaded the express module and initzialized git

## Step 2

I added the basic express script with middleware for urlunload

## Step 3

Added html page to retutn my values and make appropiate interface for user

## Step 4

I checked the work of BMI calculator and added the feature of writing in cm and m of the height

