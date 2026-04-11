

export function createTodoObject(title, duedate, priority){
    return{
        id : crypto.randomUUID(), 
        title, 
        duedate, 
        priority,
        taskState: false,
    }
}

function showError(errorMessage){
    console.log(`Error:${errorMessage}`)
}



export function createProject(projectName, givenTodo=[]){
    return{
        projectName,
        myTodos: givenTodo,    
    }
}


//one more property to see if the todo is finished or not