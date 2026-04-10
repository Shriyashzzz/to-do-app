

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



export function createProject(projectName){
    return{
        projectName,
        myTodos: [],    
    }
}


//one more property to see if the todo is finished or not