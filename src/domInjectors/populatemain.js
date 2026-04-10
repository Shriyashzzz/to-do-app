import { getTodoArray } from "../toDoDatabase.js";
import { makeTodoCard } from "../todoCard.js";


export function domInjectsArray(){
    let arrayTodo = getTodoArray();
    arrayTodo.forEach( (todoItem)=>{  
       makeTodoCard(todoItem);

    });
}


