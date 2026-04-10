
import { domInjectsArray } from "./domInjectors/populatemain.js"
import './css/styles.css';
import { popoulateAside } from "./domInjectors/populateAside.js";
import { addTaskClickHandler } from "./asideNavClicks.js";

domInjectsArray();
popoulateAside();
addTaskClickHandler();
