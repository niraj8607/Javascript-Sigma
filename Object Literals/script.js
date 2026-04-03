const student ={
    name : "Niraj",
    age : 21,
    marks : 94.4,
    city : "Motihari"
};
console.log(student);


// ------------------------------------------
//Add / Update Value
//change the city to mumbai
student.city = "Mumbai";
console.log(student);
 //Add a new property, gender : "Male"

 student.gender = "Male";
 console.log(student);

 //change the marks to A
 student.marks = "A";
 console.log(student);

 //delete
 delete student.marks;
 console.log(student);



 //-----------------------------Nested Objects---------------------

 const classInfo = {
    aman : {
        Grade : "A",
        city : "Delhi"

    },
    Niraj : {
        Grade : "O",
        City : "Motihari"
    },
    Shivam : {
        Grade : "A+",
        City :"Shiwan"
    }
 };
 console.log(classInfo);
 console.log(classInfo.Niraj);
 console.log(classInfo.Niraj.City);


 //-----------------------------Array Of objects-----------------------------
 const classInfos = [
    {
     name : "aman",
     Grdae : "A+",
     City : "Motihari"
    },
    {
        name : "Niraj",
        Grade : "O",
        City : "UP"
    },
    {
        name : "Nikky",
        Grade : "O",
        City : "Patna"
    }
 ];
 console.log(classInfos);
 console.log(classInfos[0].name);
 console.log(classInfos[1].City);



 //--------------------------------Math Objects------------------
 console.log(Math.PI);
 console.log(Math.E);
 console.log(Math.abs(-12));
 console.log(Math.floor(5.6));
 console.log(Math.ceil(5.6));
 console.log(Math.random());


 //How to genrate random number between 1 to 5

 let num = Math.floor(Math.random() *10)+1;
 console.log(num);


 //generate random number between 1 to 100
 let number = Math.floor(Math.random()*100)+1;
 console.log(number);

 //generate random number brtween 1 to 5
 let numb = Math.floor(Math.random() * 5) +1;
 console.log(numb);