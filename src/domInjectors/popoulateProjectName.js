import allIcon from "../icons/all.svg"
import leisureIcon from "../icons/beach.svg"
import workIcon from "../icons/briefcase.svg"
import funIcon from "../icons/fun.svg"
import schooIcon from "../icons/school.svg"

const asideBottomNav = document.querySelector(".asideBottomNav")

export function popoulateBottomAside(){
    let ul = document.createElement("ul");
    ul.classList.add("navWrapper")
    ul.append(createNavButton(allIcon, "Inbox"))
    ul.append(createNavButton(schooIcon, "School"))
    ul.append(createNavButton(workIcon, "Work"))
    ul.append(createNavButton(funIcon, "Fun"))
    ul.append(createNavButton(leisureIcon, "Leisure"))
    asideBottomNav.append(ul)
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






