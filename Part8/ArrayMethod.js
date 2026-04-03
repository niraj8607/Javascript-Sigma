//-------------------------forEach-------------------------------
let arr = [1,2,3,4,5];
arr.forEach(function (e){
    console.log(e);
});


let arr2 = [
    {name : "Niraj",
        marks : 98,
        age : 21

    },{
        name : "Ankit",
        age : 22,
        marks : 98
    },
    {
        name : "sahil",
        age : 23,
        marks : 99
    }

];

arr2.forEach(function (e){
    console.log(arr2);
    console.log(e.marks);
    console.log(e.age);
});


//---------------------------Map-------------------------
let num = [1,2,3,4,5,6];
let double = num.map(function (el) {
    return el * 2;
});
console.log(double);


///----------------------------------------------Filter--------------------------------
let nums = [2,4,1,5,6,2,7,8,9];
let even = nums.filter((e) => {
   return  (e%2 == 0)
});
console.log(even);


//-------------------------------------Every-------------------------------------
let numss = [1,2,3,4];
let out = numss.every((e) =>{
    return (e%2 == 0)
});
console.log(out);



//------------------------Reduce-----------------------------------
let number = [1,2,3,4];
let final = number.reduce((res, el) => (res+el));
console.log(final);


//----------------------find max of array-----------------------
let arrs = [1,8,6,10,4,2];
let max = arrs.reduce((max,el) => {
    if(max < el){
        return el;
    }else{
        return max;
    }
}) 
console.log(max);

//-------------------------------------default parameters------------------
function sum(a, b = 3){
    return a+b;
}
console.log(sum(4));