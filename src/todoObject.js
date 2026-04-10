

export function createTodoObject(title, description, duedate, priority, project){

    if (!new.target) {
        showError("Called without new");
    }
    else{
        return{
            id : crypto.randomUUID(), 
            title, 
            description, 
            duedate, 
            priority,
            project,
        }
    }
}

function showError(errorMessage){
    console.log(`Error:${errorMessage}`)
}




