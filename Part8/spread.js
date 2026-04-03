//spread
let arr = [1,10,5,4,1,7,5,6,75,8,9,4];
let ans = Math.min(...arr);
console.log(ans);
let str = "apnacollege";
console.log(...str);

//--------------------------------Spread with array literals------------------------
let arr1 = [1,2,3,4,5,6];
let newArr = [...arr1];
console.log(newArr);

let str1 = "hello";
console.log(...str1);

let str2 = [..."hello"];
console.log(str2);

let ar = [1,3,5,7,9];
let ar1 = [2,4,6,8,10];
let ans2 = [...ar , ...ar1];
console.log(ans2);

//-----------------------------spred with array objects--------------------------
const student = [
    {
        name : "Niraj",
        age : 22,
        marks : 88
    },{
        name : "Ankit",
        age : 21,
        marks : 94
    }
];
let out = {...student, id : 120};
console.log(out);
//-------------------------Destructuring----------------------------
let name = ["tony","stakes", "paters","rohit","mohit","ankit"];
let  [winner, runnerup, secondrunner] = name;
console.log(winner);



const students = {
    name : "Niraj",
    age : 22,
    subject : ["Hindi", "English", "Science"],
    username : "niraj9155",
    password : "absc"
};
let {username : user, password : pass} = students;
console.log(user);
console.log(pass);