const boxes = document.getElementsByClassName("box");
const button = document.getElementsByClassName("button");
let turn0 = true; //playerX player0

const winPattern =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6]

];

Array.from(boxes).forEach((box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        if(turn0 == true){
            box.innerHTML = "O";
            turn0 = false;
        }else{
            box.innerHTML ="X";
            turn0 = true;
        }
        box.disabled = true;
    });
    
});



