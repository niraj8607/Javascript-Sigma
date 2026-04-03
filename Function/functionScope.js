let sum = 54; //Global veriable : We can access anywhere
function calSum (a,b){
    let sum = a+b; //Function Scope: We can acess only inside the function
    console.log(sum);
}
calSum(1,2);
console.log(sum);


//---------------------lexical Scope-----------------
function outter() {
    let x = 5;
    let y = 6;

    function inner() {
        console.log(x);
    }

    inner();
}
console.log(outter());



//------------------function expression------------------
const sums = function(a,b){
    return a +b;
}
const s = sums(2,2);
console.log(s);

const hello = function(){
    return "Hello World";
}
console.log(hello());


//-------------------------------------Higher Order function----------------------
function multipleGreet(func , count){
    for(let i = 1; i <= count; i++){
        func(); // Call the passed function
    }
}

// Pass an anonymous function and the count
multipleGreet(function() {
    console.log("Hello");
}, 3);




//------------------Methods---------------------------
const calculator = {
    sum : function(a,b){
        return a + b;
    },
    sub : function(a,b){
        return a -b;
    },
    mul : function(a,b){
        return a * b;
    }
};

console.log(calculator.sum(2,9));
console.log(calculator.sub(8,9));
console.log(calculator.mul(7,5));