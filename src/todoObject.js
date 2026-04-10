

export function createTodoObject(title, duedate, priority){
    return{
        id : crypto.randomUUID(), 
        title, 
        duedate, 
        priority,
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