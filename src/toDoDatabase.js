import { createTodoObject } from "./todomaker";

const myTodos = [
    new createTodoObject("Buy Milk", "Need whole milk for baking", "2026-04-09", "Medium"),
    new createTodoObject("Call Mom", "Wish her a happy birthday", "2026-04-12", "High")
];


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