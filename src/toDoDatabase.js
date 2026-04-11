import { createTodoObject ,createProject } from "./todoObject.js";
import { myProjects } from "./defaultdata.js";
import { animateFinishedTask } from "./dom/todoCard.js";


export function addTodoArray(giventitle, givenduedate, givenpriority, givenProject ){
    for(let project of myProjects){
        if(project.projectName == givenProject){
            project.myTodos.push(createTodoObject(giventitle, givenduedate, givenpriority))
            return;
        }
    }
    let newTodo = createTodoObject(giventitle, givenduedate, givenpriority)
    let newProject = createProject(givenProject, [])
    newProject.myTodos.push(newTodo);
    myProjects.push(newProject)
    console.log(myProjects)
     
}



export function getTodoArray(givenprojectName){
    for(let project of myProjects){
        if (project.projectName == givenprojectName){
            return project.myTodos;
        }
    }
}


export function deleteTodoArray(givenId){
    for(let project of myProjects){
        for(let i = 0 ; i < project.myTodos.length; i++){
            if(project.myTodos[i].id === givenId){
                console.log(`deleting ${project.myTodos[i].title}`)
                project.myTodos.splice(i,1);
            }

        }

    }
}


export function changeTaskState(givenId){
    console.log(`sentid ${givenId}`)
    for(let project of myProjects){
        for(let i = 0 ; i < project.myTodos.length; i++){
            if(project.myTodos[i].id === givenId){
                project.myTodos[i].taskState = !project.myTodos[i].taskState;
                console.log(`taskState changed to ${project.myTodos[i].taskState}`)
                animateFinishedTask(givenId)

            }
        }

    }
}

export function getTaskInfo(givenId){
    for(let project of myProjects){
        for(let i = 0 ; i < project.myTodos.length; i++){
            if(project.myTodos[i].id === givenId){
                return project.myTodos[i];
            }

        }

    }

}

export function getAllTodos(){
    let allTodosArray = []
    for(let project of myProjects){
        for(let eachTodoArray of project.myTodos){
            allTodosArray.push(eachTodoArray);
        }
        
    }
    return allTodosArray;
}



export function checkItemFinishState(id){
    return getTaskInfo(id).taskState
}
