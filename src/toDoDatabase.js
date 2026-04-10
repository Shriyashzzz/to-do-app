import { makeTodoCard } from "./todoCard.js";
import { createTodoObject } from "./todoObject.js";

const myTodos = [
    new createTodoObject("Buy Milk", "Need whole milk for baking", "2026-04-09", "Medium", "General"),
    new createTodoObject("Call Mom", "Wish her a happy birthday", "2026-04-12", "High", "General")
];

export function addTodoArray(giventitle, givendescription, givenduedate, givenpriority, givenProject ){
     let newTask = new createTodoObject(giventitle, givendescription, givenduedate, givenpriority, givenProject )
     makeTodoCard(newTask);
     console.log(myTodos)
     
}


export function getTodoArray(){

    return myTodos;

}
export function deleteTodoArray(givenId){
    for(let i= 0; i <myTodos.length; i++){
        if (myTodos[i].id == givenId){
            myTodos.splice(i,1)
            console.log(myTodos)
        }
        
    }
}

