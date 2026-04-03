//Call Stack
function hello(){
    console.log("inside hello function");
}

function demo(){
    console.log("Calling hello function");
    hello();
}

console.log("Calling demo function");
demo();

//Example
function one(){
    return 1;
}
function two(){
    return one() + one();
}

function three(){
    const ans = two() + one();
    console.log(ans);
}
three();