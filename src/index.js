
import { domInjectsArray } from "./dom/populatemain.js"
import './css/styles.css';
import { popoulateAside } from "./dom/populateAsideTop.js";
import { addTaskClickHandler } from "./dom/navButton.js";
import { popoulateBottomAside } from "./dom/popoulateProjectName.js";




domInjectsArray();
popoulateAside();
addTaskClickHandler();
popoulateBottomAside();





