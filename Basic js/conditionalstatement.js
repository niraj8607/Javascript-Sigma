//if statement
console.log("Before if statement");
let age = 23;
if(age >= 18){
    console.log("You can vote");
}
if(age < 18){
    console.log("You can't vote");
}
console.log("After if statement");
//Pratice question
//Traffic loght system
let color = "red";
if(color == "red"){
    console.log("STOP, light is red");
}
if(color == "green"){
    console.log("Go,light is green");
}
if(color == "yellow"){
    console.log("Slow Down,light is yellow");
}
//nested if else
let marks = 45;
if(marks >= 33){
    console.log("Pass");
    if(marks >= 80){
        console.log("Grade : O");
    }else{
        console.log("Grade : A");
    }
}else{
    console.log("Fail");
}