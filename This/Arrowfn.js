const sum = (a , b) => {
    console.log(a+b);
}
sum(2,4);


const cube = (n) => {
    return n*n*n;
}
console.log(cube(2));


const pow = (n) =>{
    return Math.pow(n,2);
}
console.log(pow(4));

//--------------------Implicit return-----------------------------
const mul = (a,b) => (
    a * b
);
console.log(mul(8,9));
