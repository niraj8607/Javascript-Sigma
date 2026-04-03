//---------------------this keyword------------------------
const student = {
    name : "Niraj",
    age : 21,
    eng : 84,
    Math : 94,
    Hindi : 74,
    phy : 97,

    getAvg(){
        let avg = (this.Math + this.eng + this.phy)/3;
        return avg;
    }
}
console.log(student.getAvg());

//this keyword refers to executing the current piece of code

