let msg = "        Hello    ";
let newmsg = msg.trim();
console.log(msg);
console.log(newmsg);

//to UpperCase nd LowerCase
let name = "Niraj";
let res = name.toUpperCase();
console.log(res);
let res1 = name.toLowerCase();
console.log(res1);

let str2 = "ilovecoding";
let ans = str2.indexOf("love");
console.log(ans);
console.log(str2.indexOf("j"));
console.log(str2.indexOf("o"));

//method chaining
let message = "     hello   ";
let result = message.toUpperCase().trim();
console.log(result);

//slice
let str3 = "ilovecoding";
console.log(str3.slice(0,5));
console.log(str3.slice(5));
console.log(str2.slice(-1));
console.log(str2.slice(-2));
console.log(str2.slice(-3));

//replace
let str4 = "ilovecoding";
console.log(str4.replace("love", "do"));
console.log(str4.replace("o", "x"));
console.log(str4.repeat(4));
//-----------------Array-------------------------
let marks = [95,45,65,78,99];
console.log(marks[0]);
console.log(marks.length);

//mixed arr
let mixed = ["aman",98,45,65];
console.log(mixed[0]);
console.log(mixed[0][0]);

//--------------------Arrays are mutable-----------------------------
let fruits = ["mango", "apple", "orange"];
fruits[0] = "banana";
fruits[10] = "grapes";
console.log(fruits);

//----------------------Arrays Methods----------------------
let car = ["audi","maruti","BMW","Creta"];
car.push("toyota");
car.pop()
console.log(car);
car.push("ferari");
console.log(car);
car.pop();
console.log(car);
car.shift();
console.log(car);
car.unshift("niraj");
console.log(car);
//include and indexof
let primary = ["yellow", "red", "green"];
console.log(primary.indexOf("red"));
console.log(primary.indexOf("xyz"));
console.log(primary.includes("red"));
console.log(primary.includes("xyz"));

//concat and reverse
let secondary = ["voilet","pink","ornage"];
console.log(primary.concat(secondary));
console.log(primary.reverse());
 //------------------slice------------------
 let colors = ["red","yellow","blue","orange","pink","white"];
 console.log(colors.slice());
 console.log(colors.slice(2));
 console.log(colors.slice(2,3));
 console.log(colors.slice(-2));

 //-----------------splice----------------------
 console.log(colors.splice(2));
 console.log(colors.splice(0,1));
 console.log(colors);
 console.log(colors.splice(0,1,"grey","blue"));
 console.log(colors);

 
