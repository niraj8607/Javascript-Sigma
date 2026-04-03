let todo = [];
let req = prompt("Please Enter your request");
while(true){
  if(req == "quit"){
    console.log("quiting app");
    break;
  }
  if(req == "list"){
    for(let i=0; i<todo.length; i++){
        console.log(i);
    }
    console.log("-----------");
  }else if(req == "add"){
    let task = prompt("Please enter the task you want to add");
    todo.push(task);
    console.log("task added");
  }
  else if(req == "delete"){
    let index = prompt("Please enter the index which you want to delete");
    todo.splice(index,1);
  }
  req = prompt("Please enter your request");
}