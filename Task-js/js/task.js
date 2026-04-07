
//Add


let q1_v1 = 2;
let q1_v2 = 4;

document.getElementById("q1").innerText = "Q1. Create a program to calculate the sum of two numbers.";
document.getElementById("q1-value").innerText = "Vaules : " + q1_v1 + " & " + q1_v2;
document.getElementById("q1-ans").innerText = "Ans : " + (q1_v1 + q1_v2);

//Difference


let q2_v1 = 2;
let q2_v2 = 4;

document.getElementById("q2").innerText = "Q2. Create a program to calculate the difference between two numbers.";
document.getElementById("q2-value").innerText = "Vaules : " + q2_v1 + " & " + q1_v2;
document.getElementById("q2-ans").innerText = "Ans : " + (q2_v1 - q2_v2);


//Product
let q3_v1 = 2;
let q3_v2 = 4;

document.getElementById("q3").innerText = "Q3. Develop a function to calculate the product of two numbers.";
document.getElementById("q3-value").innerText = "Vaules : " + q2_v1 + " & " + q1_v2;
document.getElementById("q3-ans").innerText = "Ans : " + (q3_v1 * q3_v2);

//Handle division by zero
let q4_v1 = 2;
let q4_v2 = 4;



    var a = 2;
    var b = 0;

    
document.getElementById("q4").innerText = "Q4. Develop a function to calculate the product of two numbers.";
document.getElementById("q4-value").innerText = "Vaules : " + a + " & " + b;
// document.getElementById("q4-ans").innerText = "Ans : " + (q4_v1 * q4_v2);
if (b == 0) {
        document.getElementById("q4-ans").innerHTML = "Cannot divide by zero";
    } else {
        document.getElementById("q4-ans").innerHTML = a / b;
    }

    // Q5 Square & Cube
let q5_v = 3;

document.getElementById("q5").innerText = "Q5. Calculate square and cube of a number.";
document.getElementById("q5-value").innerText = "Value : " + q5_v;
document.getElementById("q5-ans").innerText = "Square : " + (q5_v*q5_v) + " , Cube : " + (q5_v*q5_v*q5_v);


// Q6 Area of Rectangle
let l = 10;
let w = 5;

document.getElementById("q6").innerText = "Q6. Calculate area of rectangle.";
document.getElementById("q6-value").innerText = "Values : " + l + " & " + w;
document.getElementById("q6-ans").innerText = "Area : " + (l*w);


// Q7 Area of Circle
let r = 7;

document.getElementById("q7").innerText = "Q7. Calculate area of circle.";
document.getElementById("q7-value").innerText = "Radius : " + r;
document.getElementById("q7-ans").innerText = "Area : " + (3.14*r*r);


// Q8 Celsius to Fahrenheit
c = 30;

document.getElementById("q8").innerText = "Q8. Convert Celsius to Fahrenheit.";
document.getElementById("q8-value").innerText = "Celsius : " + c;
document.getElementById("q8-ans").innerText = "Fahrenheit : " + ((c*9/5)+32);


// Q9 Simple Interest
let P = 1000;
let R = 5;
let T = 2;

document.getElementById("q9").innerText = "Q9. Calculate Simple Interest.";
document.getElementById("q9-value").innerText = "Values : " + P + ", " + R + ", " + T;
document.getElementById("q9-ans").innerText = "SI : " + ((P*R*T)/100);


// Q10 Even or Odd
let n1 = 4;

document.getElementById("q10").innerText = "Q10. Check even or odd.";
document.getElementById("q10-value").innerText = "Value : " + n1;

if(n1 % 2 == 0){
    document.getElementById("q10-ans").innerText = "Even";
}else{
    document.getElementById("q10-ans").innerText = "Odd";
}


// Q11 Positive, Negative or Zero
let n2 = -3;

document.getElementById("q11").innerText = "Q11. Check positive, negative or zero.";
document.getElementById("q11-value").innerText = "Value : " + n2;

if(n2 > 0){
    document.getElementById("q11-ans").innerText = "Positive";
}else if(n2 < 0){
    document.getElementById("q11-ans").innerText = "Negative";
}else{
    document.getElementById("q11-ans").innerText = "Zero";
}


// Q12 Largest of Two Numbers
let a1 = 10;
let b1 = 20;

document.getElementById("q12").innerText = "Q12. Find largest of two numbers.";
document.getElementById("q12-value").innerText = "Values : " + a1 + " & " + b1;

if(a1 > b1){
    document.getElementById("q12-ans").innerText = "A is larger";
}else{
    document.getElementById("q12-ans").innerText = "B is larger";
}

// Q13 Largest of Three Numbers
 a = 10, b = 25, c = 15;

document.getElementById("q13").innerText = "Q13. Find largest of three numbers.";
document.getElementById("q13-value").innerText = "Values : " + a + ", " + b + ", " + c;

if(a > b && a > c){
    document.getElementById("q13-ans").innerText = "A is largest";
}else if(b > a && b > c){
    document.getElementById("q13-ans").innerText = "B is largest";
}else{
    document.getElementById("q13-ans").innerText = "C is largest";
}


// Q14 Voting Eligibility
let age = 20;

document.getElementById("q14").innerText = "Q14. Check voting eligibility.";
document.getElementById("q14-value").innerText = "Age : " + age;

if(age >= 18){
    document.getElementById("q14-ans").innerText = "Eligible for voting";
}else{
    document.getElementById("q14-ans").innerText = "Not eligible";
}


// Q15 Grade Calculation
let marks = 82;

document.getElementById("q15").innerText = "Q15. Calculate grade.";
document.getElementById("q15-value").innerText = "Marks : " + marks;

if(marks >= 90){
    document.getElementById("q15-ans").innerText = "Grade A";
}else if(marks >= 75){
    document.getElementById("q15-ans").innerText = "Grade B";
}else if(marks >= 50){
    document.getElementById("q15-ans").innerText = "Grade C";
}else{
    document.getElementById("q15-ans").innerText = "Fail";
}


// Q16 Leap Year
let year = 2024;

document.getElementById("q16").innerText = "Q16. Check leap year.";
document.getElementById("q16-value").innerText = "Year : " + year;

if((year % 4 == 0 && year % 100 != 0) || (year % 400 == 0)){
    document.getElementById("q16-ans").innerText = "Leap Year";
}else{
    document.getElementById("q16-ans").innerText = "Not Leap Year";
}


// Q17 Divisible by 5 and 11
let num = 55;

document.getElementById("q17").innerText = "Q17. Check divisible by 5 and 11.";
document.getElementById("q17-value").innerText = "Number : " + num;

if(num % 5 == 0 && num % 11 == 0){
    document.getElementById("q17-ans").innerText = "Divisible by both";
}else{
    document.getElementById("q17-ans").innerText = "Not divisible by both";
}


// Q18 Simple Calculator 
let x = 10, y = 5;
let op = "+";   

document.getElementById("q18").innerText = "Q18. Simple calculator using switch.";
document.getElementById("q18-value").innerText = "Values : " + x + " " + op + " " + y;

switch(op){
    case "+":
        document.getElementById("q18-ans").innerText = x + y;
        break;
    case "-":
        document.getElementById("q18-ans").innerText = x - y;
        break;
    case "*":
        document.getElementById("q18-ans").innerText = x * y;
        break;
    case "/":
        if(y == 0){
            document.getElementById("q18-ans").innerText = "Cannot divide by zero";
        }else{
            document.getElementById("q18-ans").innerText = x / y;
        }
        break;
    default:
        document.getElementById("q18-ans").innerText = "Invalid operator";
}


// Q19 BMI Calculation
let weight = 60;
let height = 1.7;

let bmi = weight / (height * height);

document.getElementById("q19").innerText = "Q19. Calculate BMI.";
document.getElementById("q19-value").innerText = "Weight : " + weight + " Height : " + height;

if(bmi < 18.5){
    document.getElementById("q19-ans").innerText = "Underweight";
}else if(bmi < 25){
    document.getElementById("q19-ans").innerText = "Normal";
}else if(bmi < 30){
    document.getElementById("q19-ans").innerText = "Overweight";
}else{
    document.getElementById("q19-ans").innerText = "Obese";
}


// Q20 Electricity Bill
let units = 250;
let bill = 0;

document.getElementById("q20").innerText = "Q20. Calculate electricity bill.";
document.getElementById("q20-value").innerText = "Units : " + units;

if(units <= 100){
    bill = units * 5;
}else if(units <= 200){
    bill = (100 * 5) + (units - 100) * 7;
}else{
    bill = (100 * 5) + (100 * 7) + (units - 200) * 10;
}

document.getElementById("q20-ans").innerText = "Bill : ₹" + bill;

