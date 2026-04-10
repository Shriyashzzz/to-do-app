import { createTodoObject, createProject } from "./todoObject.js"

//entry point of myProjects


export let myProjects = [
    createProject("General"),
    createProject("School"),
    createProject("Work"),
    createProject("Fun"),
    createProject("Leisure")
]

myProjects[0].myTodos.push(
    createTodoObject("Buy Milk", "2026-04-09", "Medium"),
    createTodoObject("Call Mom", "2026-04-12", "High")
)
