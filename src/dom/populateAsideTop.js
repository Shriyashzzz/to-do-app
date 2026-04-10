
import addIcon from '../icons/plus-circle.svg'
import { initiateAddProjectLogic } from "./addUserProject.js";
import addprojecticon from "../icons/addproject.svg"
const asideTopNav = document.querySelector(".asideNav")

export function popoulateAside(){
    let ul = document.createElement("ul");
    ul.append(createNavButton(addIcon,"Add Task", "addTask"));
    ul.append(createNavButton(addprojecticon, "Add Project", "projectAdd"))
    asideTopNav.append(ul);
    initiateAddProjectLogic()
}

function createNavButton(givenIcon, labelText, givenClassName) {
    const navItemLi = document.createElement("li");
    navItemLi.classList.add("navItem",givenClassName  )
    const svgIcon = document.createElement("img");
    svgIcon.src = givenIcon;
    svgIcon.classList.add("icons");
    const label = document.createElement("p");
    label.textContent = labelText;
    navItemLi.append(svgIcon, label);
    return navItemLi;
}





