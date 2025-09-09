
// 1. Variables & Data Types

let my_name = "mina azer";
let my_age = 20;
let am_i_student = true;

// 2. Arithmetic Operators

var x = 20;
var y = 10;

document.writeln("x + y = "+(x+y)+"<br>");
document.writeln("x - y = "+(x-y)+"<br>");
document.writeln("x * y = "+(x*y)+"<br>");
document.writeln("x / y = "+(x/y)+"<br>");
document.writeln("x % y = "+(x%y)+"<br>");

// 3. Array

let favorite_fruits=["mango","banana","melon","apple","watermelon"];
document.writeln(favorite_fruits+"<br>");
document.writeln(favorite_fruits[0]," ",favorite_fruits[4]);

favorite_fruits.push("cactus fruit");
document.writeln("<br>"+favorite_fruits);
favorite_fruits.shift(0);
document.writeln("<br>"+favorite_fruits);

// 4. Object

let student = {
    name:"mina",
    age:20,
    grade:"A",
    subjects:["Math", "Science"],
};

document.writeln("name : "+student.name +" grade : "+ student.grade+"<br>");
student.isGraduated = true;
document.writeln(student.name +" "+student.isGraduated);