import { getTodoArray, getAllTodos } from "../toDoDatabase.js";
import { makeTodoCard } from "./todoCard.js";
import { todoCardContainer } from "./todoCard.js";
export function domInjectsArray(givenProjectName = "General"){
    if(givenProjectName == "Inbox"){
        givenProjectName = "General"
    }
    let arrayTodo = []
    todoCardContainer.innerHTML =""
    if (givenProjectName == "General"){
         arrayTodo = getAllTodos();
        
    }else{
         arrayTodo = getTodoArray(givenProjectName);
    }
    
    arrayTodo.forEach( (todoItem)=>{  
       makeTodoCard(todoItem);

    });
}


