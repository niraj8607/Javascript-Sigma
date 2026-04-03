const h1 = document.querySelector("h1");

function changeColor(color, delay, nextColorChange){
    setTimeout(() =>{
        h1.style.color = color;
        nextColorChange();
    },delay);
}

changeColor("red", 1000, () =>{
  changeColor("green",1000, () =>{   //callback nesting is also called callback hell
   changeColor("orange",1000);
  });
});