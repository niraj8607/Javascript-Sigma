function hello(){
    console.log("Hello");
}
hello();//function calling

function printName(){
    console.log("apna college");
}

printName();

function print1to5(){
    for(let i=1; i<=5; i++){
        console.log(i);
    }
}
print1to5();

function isAdult(){
    let age = 18;
    if(age >=18){
        console.log("Adult");
    }
}
isAdult();



//----------------------Roll Dice---------------------------------
function rollDice(){
    let num = Math.floor(Math.random() * 6)+1;
    console.log(num);
}
rollDice();


//---------------------Function with parameter
function personalInfo(name, age){
    console.log(`${name} 's is ${age}.`);
}
personalInfo("Niraj",23);



function printSum(a, b){
    console.log(`Sum is ${a+b}`);
}
printSum(10,5);

//-----------create a function that gives average of 3 Numbers-----------------------------------
function printAvg(a,b,c){
    console.log(`Average of 3 number is ${(a+b+c)/3}`);
}
printAvg(10,20,31);


//------------Create a function that print multiplication of table-----------------------
function printTable(number){
    for(let i=1; i<=10; i++){
        console.log(`5 * ${i} = ${number * i}`);
    }
}
printTable(5);

//------------------Return keyword--------------------------
function printSum(a, b){
    return a+b;
}
let s = printSum(10,5);
console.log(s);


//-----------------------Create a function that return sum of 1 to n
function printSum1toN(n){
    let sum = 0;
    for(let i=1; i<=n; i++){
        sum += i;
    }
    return sum;
}
console.log(printSum1toN(5));