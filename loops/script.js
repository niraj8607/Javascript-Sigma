//for loop
for(let i=1; i<=5; i++){
    console.log(i);
}

//print all odd number from 1 to 15
for(let i=1; i<=15; i++){
    if(i %2 != 0){
        console.log(i);
    }
}


//print all even number from 2 to 10
for(let i=2; i<=10; i++){
    if(i%2 == 0){
        console.log(i);
    }
}


//print multiplication table of 5
let num = 5;
for(let  i=1; i<=10; i++){
    console.log(num*i);
}


//for loop with Array
let arr =["apple","mango","banana","grapes","orange"];
for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}

//Nested loop with nested array
let hero = [["Ironman", "Spiderman", "thor"], ["Superhero", "wonderman", "game"]];
for(let i=0; i<hero.length; i++){
    for(let j=0; j<hero[i].length; j++){
        console.log(hero[i][j]);
    }
}