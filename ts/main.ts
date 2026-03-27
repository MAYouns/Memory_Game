import createElement from '../ts/models/createElement.model.js';
import welcomeComponent from '../ts/models/welcome.model.js';
import {progDiv} from "../ts/models/progress.model.js";
import cardsComponent from "../ts/models/card.model.js";
import endGameComponent from '../ts/models/endGame.module.js';

const headingStyle = 'text-white text-center mt-3 text-2xl';
const heading = createElement('h1', {class: headingStyle}, 'Memory Game');
document.body.prepend(heading);

document.getElementById("app")?.append(welcomeComponent, progDiv, cardsComponent,endGameComponent);