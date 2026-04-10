import allIcon from "../icons/all.svg"
import leisureIcon from "../icons/beach.svg"
import workIcon from "../icons/briefcase.svg"
import funIcon from "../icons/fun.svg"
import schooIcon from "../icons/school.svg"

const asideBottomNav = document.querySelector(".asideBottomNav")
let ul = document.createElement("ul");

export function popoulateBottomAside(){
    populatePorjectName(allIcon, "Inbox")
    populatePorjectName(schooIcon, "School")
    populatePorjectName(workIcon, "Work")
    populatePorjectName(funIcon, "Fun")
    populatePorjectName(leisureIcon, "Leisure")
   
}

function createNavButton(givenIcon, labelText, givenClassName) {
    const navItemLi = document.createElement("li");
    if(givenClassName){
        navItemLi.classList.add(givenClassName);
    }
    navItemLi.classList.add("navItem");
    const svgIcon = document.createElement("img");
    svgIcon.src = givenIcon;
    svgIcon.classList.add("icons");
    const label = document.createElement("p");
    label.textContent = labelText;
    navItemLi.append(svgIcon, label);
    return navItemLi;
}




export function populatePorjectName(icon, projectName, givenul=ul){
   
    ul.classList.add("navWrapper")
    ul.append(createNavButton(icon, projectName))
    asideBottomNav.append(ul)
}

