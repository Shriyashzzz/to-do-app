import { getTodoArray } from "../toDoDatabase.js";
import { makeTodoCard } from "../todoCard.js";
import { todoCardContainer } from "../todoCard.js";
export function domInjectsArray(givenProjectName = "General"){
    if(givenProjectName == "Inbox"){
        givenProjectName = "General"
    }
    todoCardContainer.innerHTML =""
    let arrayTodo = getTodoArray(givenProjectName);
    arrayTodo.forEach( (todoItem)=>{  
        
        
       makeTodoCard(todoItem);

    });
}


