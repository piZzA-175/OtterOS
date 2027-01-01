function tb8_makeArray(n){
this.length = n;
return this.length;
}
tb8_messages = new tb8_makeArray(3);
tb8_messages[0] = "typing.......";
tb8_messages[1] = "This is OtterOS!";
tb8_messages[2] = "Have fun!!";
tb8_rptType = 'infinite';
tb8_rptNbr = 5;
tb8_speed = 100;
tb8_delay = 2000;
var tb8_counter=1;
var tb8_currMsg=0;
var tb8_tekst ="";
var tb8_i=0;
var tb8_TID = null;
function tb8_pisi(){
tb8_tekst = tb8_tekst + tb8_messages[tb8_currMsg].substring(tb8_i, tb8_i+1);
document.title = tb8_tekst;
tb8_sp=tb8_speed;
tb8_i++;
if (tb8_i==tb8_messages[tb8_currMsg].length){
tb8_currMsg++; tb8_i=0; tb8_tekst="";tb8_sp=tb8_delay;
}
if (tb8_currMsg == tb8_messages.length){
if ((tb8_rptType == 'finite') && (tb8_counter==tb8_rptNbr)){
clearTimeout(tb8_TID);
return;
}
tb8_counter++;
tb8_currMsg = 0;
}
tb8_TID = setTimeout("tb8_pisi()", tb8_sp);
}
tb8_pisi()

var trailLength = 11 
var path = "images/cursor.png"

var i, d = 0
var images, storage, divs

function initTrail() { 
	images = new Array()
  divs = new Array()
	for (i = 0; i < parseInt(trailLength); i++) {
		images[i] = new Image()
		images[i].src = path
    images[i].style.width = "34px"
	}
	storage = new Array() 
	for (i = 0; i < images.length*3; i++) {
		storage[i] = 0
	}
	for (i = 0; i < images.length; i++) { 
    divs[i] = document.createElement("div")
	  divs[i].style.cssText = "position:absolute;z-index:999999;height:0;width:0;pointer-events:none"
	  divs[i].appendChild(images[i])
	  document.body.appendChild(divs[i])
	}
	trail()
}
function trail() { 
	for (i = 0; i < images.length; i++) { 
		divs[i].style.top = storage[d] + "px" 
    divs[i].style.left = storage[d+1] + "px"
		d = d+2
	}
	for (i = storage.length; i >= 2; i--) { 
		storage[i] = storage[i-2]
	}
	d = 0
	setTimeout( trail , 10 )  
}
function processEvent(e) { // catches and processes the mousemove event 
  storage[0] = e.pageY+12
  storage[1] = e.pageX+12
}
document.addEventListener("mousemove", processEvent) // start capturing
if (document.body) {
	initTrail()
} else {
	document.addEventListener("DOMContentLoaded", initTrail)
}

function updateTime() {
    var currentTime = new Date().toLocaleString();
    var timeElement = document.querySelector("#time");
    timeElement.innerHTML = currentTime;
}
setInterval(updateTime, 1000);

// Makes the welcome screen draggable
dragElement(document.getElementById("welcome"));

function dragElement(element) {
  //initialX and initialY store the mouse coordinates when dragging starts. currentX and currentY store the distance the mouse has moved during dragging.
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  element.onmousedown = startDragging;

  function startDragging(e) {
    e = e || window.event;

    if (e.target.closest("input, button, textarea, a, label, iframe")) return;

    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }

  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

// Opening & Closing The Window
var welcomeScreen = document.querySelector("#welcome");

function closeWindow(element) {
  element.style.display = "none";
}

function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;
  element.style.zIndex = biggestIndex;
}

var welcomeScreenClose = document.querySelector("#close-welcome");
var welcomeScreenOpen = document.querySelector("#open-welcome");

welcomeScreenClose.addEventListener("click", function() {
  closeWindow(welcomeScreen);
});

welcomeScreenOpen.addEventListener("click", function() {
  openWindow(welcomeScreen);
});

//---------------------------------------------------------------------------

var selectedIcon = undefined;

function selectIcon(element) {
  element.classList.add("selected");
  selectedIcon = element;
} 

function deselectIcon(element) {
  if (!element) return; // nothing selected, nothing to do
  element.classList.remove("selected");
  selectedIcon = undefined;
}

function handleIconTap(element,screen) {
  if (element.classList.contains("selected")) {
    deselectIcon(element)
    openWindow(screen)
  } else {
    selectIcon(element)
  }
  }

dragElement(document.querySelector("#Otterwiki"));

var otterwikiScreen = document.querySelector("#Otterwiki")
var otterwikiScreenClose = document.querySelector("#close-Otterwiki")
otterwikiScreenClose.addEventListener("click", () => closeWindow(otterwikiScreen));

var otterwikiScreenOpen = document.querySelector("#Otterwiki-app");
otterwikiScreenOpen.addEventListener("click", () => openWindow(otterwikiScreen));

//for making window rise to the top
var biggestIndex = 1;

function handleWindowTap(element) {
  biggestIndex++;
  element.style.zIndex = biggestIndex;
  deselectIcon(selectedIcon)
}

function addWindowTapHandling(element) {
  element.addEventListener("mousedown", () =>
    handleWindowTap(element)
  )
}

addWindowTapHandling(welcomeScreen);
handleWindowTap(welcomeScreen);
addWindowTapHandling(otterwikiScreen);
handleWindowTap(otterwikiScreen);

function initializeIcon(name) {
var icon = document.querySelector("#" + name + "-app")
var screen = document.querySelector("#" + name)
icon.addEventListener("click", () => handleIconTap(icon, screen));
}

function initializeWindow(elementName) {
  var screen = document.querySelector("#" + elementName)
  addWindowTapHandling(screen)
  dragElement(screen)
  if(elementName != "welcome") {
    initializeIcon(elementName)  
  }
}

initializeWindow("welcome");
initializeWindow("Otterwiki");
initializeWindow("calculator");
initializeWindow("clicker");
initializeWindow("JSpaint");
initializeWindow("todo");

//to toggle side bar
document.addEventListener("DOMContentLoaded", () => {
 const sidebar = document.getElementById('sidebar');
  const buttons = sidebar.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.content');
 
  sidebar.addEventListener('click', (e) => {
    const link = e.target.closest('.nav-btn');
    if (!link) return;
 
    e.preventDefault(); // stop the browser from jumping/scrolling to the #anchor
 
    const targetId = link.dataset.target;
 
    // swap active link
    buttons.forEach(b => b.classList.toggle('active', b === link));
 
    // swap active panel
    panels.forEach(c => c.classList.toggle('active', c.id === targetId));
  });
});

//for calculator

var calculatorScreen = document.querySelector("#calculator")
var calculatorScreenClose = document.querySelector("#close-calculator")
calculatorScreenClose.addEventListener("click", () => closeWindow(calculatorScreen));

var calculatorScreenOpen = document.querySelector("#calculator-app");
calculatorScreenOpen.addEventListener("click", () => openWindow(calculatorScreen));

let currentInput = '';
let currentOperation = '';
let previousInput = '';

function appendNumber(number) {
    currentInput += number;
    document.getElementById('display').value = `${previousInput} ${currentOperation} ${currentInput}`;
}

function appendOperation(operation) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        calculate(); 
    }
    currentOperation = operation;
    previousInput = currentInput;
    currentInput = '';
    document.getElementById('display').value = `${previousInput} ${currentOperation}`;
}

function calculate() {
  if (previousInput === '' || currentInput === '') return;
  let result;
  let prev = parseFloat(previousInput);
  let current = parseFloat(currentInput);

  switch (currentOperation) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        alert("Cannot divide by zero");
        return;
      }
        result = prev / current;
        break;
    default:
      return;
    }

  currentInput = result.toString();
  currentOperation = '';
  previousInput = '';
  document.getElementById('display').value = currentInput;
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    currentOperation = '';
    document.getElementById('display').value = '';
}

//for clicker

var clickerScreen = document.querySelector("#clicker");
var clickerScreenClose = document.querySelector("#close-clicker");
clickerScreenClose.addEventListener("click", () => closeWindow(clickerScreen));

var clickerScreenOpen = document.querySelector("#clicker-app");
clickerScreenOpen.addEventListener("click", () => openWindow(clickerScreen));

let shell= document.querySelector('.shell-cost');
let parsedShell = parseFloat(shell.innerHTML);

let spc = 1;

let sps = 0;

let spcText = document.querySelector(".spc-text");
let spsText = document.querySelector(".sps-text");

let shellImgContainer = document.querySelector("#shell-img-container");

setInterval(() =>{
  parsedShell += sps/10;
  shell.innerHTML = Math.round(parsedShell);
  spcText.innerHTML = Math.round(spc);
  spsText.innerHTML = Math.round(sps);
}, 100)

function incrementShell(event) {
  shell.innerHTML = Math.round(parsedShell += spc);

  var x = event.offsetX;
  var y = event.offsetY;

  const div = document.createElement('div');
  div.innerHTML = `+${Math.round(spc)}`;
  div.style.cssText = `color: #4b2e21; position: absolute; top: ${y}px; left: ${x}px; font-size: 15px; font-family: "Yusei Magic", sans-serif; pointer-events: none;`;
  shellImgContainer.appendChild(div);

  div.classList.add("fade-up");

  timeout(div);
}

const timeout = (div) => {
  setTimeout(()=> {
    div.remove();
  },800)
};

let rockCost = document.querySelector('.rock-cost');
let parsedRockCost = parseFloat(rockCost.innerHTML);

let rockLevel = document.querySelector('.rock-level');
let rockIncrease = document.querySelector('.rock-increase');
let parsedRockIncrease = parseFloat(rockIncrease.innerHTML);

function buyRock() {
  if (parsedShell >= parsedRockCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedRockCost);

    rockLevel.innerHTML ++

    parsedRockIncrease = parseFloat((parsedRockIncrease * 1.05).toFixed(2));
    rockIncrease.innerHTML = parsedRockIncrease;
    spc += parsedRockIncrease;

    parsedRockCost *= 1.2;
    rockCost.innerHTML = Math.round(parsedRockCost);
  }
}

let kelpCost = document.querySelector('.kelp-cost');
let parsedKelpCost = parseFloat(kelpCost.innerHTML);

let kelpLevel = document.querySelector('.kelp-level');
let kelpIncrease = document.querySelector('.kelp-increase');
let parsedKelpIncrease = parseFloat(kelpIncrease.innerHTML);

function buyKelp() {
  if (parsedShell >= parsedKelpCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedKelpCost);

    kelpLevel.innerHTML ++

    parsedKelpIncrease = parseFloat((parsedKelpIncrease * 1.05).toFixed(2));
    kelpIncrease.innerHTML = parsedKelpIncrease;
    sps += parsedKelpIncrease;

    parsedKelpCost *= 1.8;
    kelpCost.innerHTML = Math.round(parsedKelpCost);
  }
}

let fishCost = document.querySelector('.fish-cost');
let parsedFishCost = parseFloat(fishCost.innerHTML);

let fishLevel = document.querySelector('.fish-level');
let fishIncrease = document.querySelector('.fish-increase');
let parsedFishIncrease = parseFloat(fishIncrease.innerHTML);

function buyFish() {
 if (parsedShell >= parsedFishCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedFishCost);

    fishLevel.innerHTML ++

    parsedFishIncrease = parseFloat((parsedFishIncrease * 1.05).toFixed(2));
    fishIncrease.innerHTML = parsedFishIncrease;
    sps += parsedFishIncrease;

    parsedFishCost *= 1.8;
    fishCost.innerHTML = Math.round(parsedFishCost);
  }
}

let crabCost = document.querySelector('.crab-cost');
let parsedCrabCost = parseFloat(crabCost.innerHTML);

let crabLevel = document.querySelector('.crab-level');
let crabIncrease = document.querySelector('.crab-increase');
let parsedCrabIncrease = parseFloat(crabIncrease.innerHTML);

function buyCrab() {
 if (parsedShell >= parsedCrabCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedCrabCost);

    crabLevel.innerHTML ++

    parsedCrabIncrease = parseFloat((parsedCrabIncrease * 1.05).toFixed(2));
    crabIncrease.innerHTML = parsedCrabIncrease;
    sps += parsedCrabIncrease;

    parsedCrabCost *= 1.8;
    crabCost.innerHTML = Math.round(parsedCrabCost);
  }
}

let urchinCost = document.querySelector('.urchin-cost');
let parsedUrchinCost = parseFloat(urchinCost.innerHTML);

let urchinLevel = document.querySelector('.urchin-level');
let urchinIncrease = document.querySelector('.urchin-increase');
let parsedUrchinIncrease = parseFloat(urchinIncrease.innerHTML);

function buyUrchin() {
  if (parsedShell >= parsedUrchinCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedUrchinCost);

    urchinLevel.innerHTML ++

    parsedUrchinIncrease = parseFloat((parsedUrchinIncrease * 1.05).toFixed(2));
    urchinIncrease.innerHTML = parsedUrchinIncrease;
    sps += parsedUrchinIncrease;

    parsedUrchinCost *= 1.8;
    urchinCost.innerHTML = Math.round(parsedUrchinCost);
  }
}

let otterCost = document.querySelector('.otter-cost');
let parsedOtterCost = parseFloat(otterCost.innerHTML);

let otterLevel = document.querySelector('.otter-level');
let otterIncrease = document.querySelector('.otter-increase');
let parsedOtterIncrease = parseFloat(otterIncrease.innerHTML);

function buyOtter() {
  if (parsedShell >= parsedOtterCost) {
    shell.innerHTML = Math.round(parsedShell -= parsedOtterCost);

    otterLevel.innerHTML ++

    parsedOtterIncrease = parseFloat((parsedOtterIncrease * 1.05).toFixed(2));
    otterIncrease.innerHTML = parsedOtterIncrease;
    sps += parsedOtterIncrease;

    parsedOtterCost *= 1.8;
    otterCost.innerHTML = Math.round(parsedOtterCost);
  }
}

//for JSpaint

var jspaintScreen = document.querySelector("#JSpaint")
var jspaintScreenClose = document.querySelector("#close-jspaint")
jspaintScreenClose.addEventListener("click", () => closeWindow(jspaintScreen));

var jspaintScreenOpen = document.querySelector("#JSpaint-app");
jspaintScreenOpen.addEventListener("click", () => openWindow(jspaintScreen));

//for todo app

var todoScreen = document.querySelector("#todo")
var todoScreenClose = document.querySelector("#close-todo")
todoScreenClose.addEventListener("click", () => closeWindow(todoScreen));

var todoScreenOpen = document.querySelector("#todo-app");
todoScreenOpen.addEventListener("click", () => openWindow(todoScreen));

const todoForm = document.querySelector("#todo-form");
const todoInput = document.getElementById("todo-input");
const todoListUL = document.getElementById("todo-list");

let allToDos = getTodos();
updateTodoList();

todoForm.addEventListener("submit", function(e){
  e.preventDefault();
  addToDo();
})

function addToDo() {
  const todoText = todoInput.value.trim();
  if (todoText.length > 0) {
    const todoObject = {
      text: todoText,
      completed: false
    }
    allToDos.push(todoObject);
    updateTodoList();
    saveTodos();
    todoInput.value = "";
  }
}

function updateTodoList() {
  todoListUL.innerHTML = "";
  allToDos.forEach((task , taskIndex) => {
    todoItem = createTodoItem(task , taskIndex);
    todoListUL.append(todoItem);
  })
}

function createTodoItem(task , taskIndex) {
  const todoID = "todo-" + taskIndex;
  const todoLI = document.createElement("li");
  const todoText = task.text;
  todoLI.className = "task";
  todoLI.innerHTML = `
    <input type="checkbox" id="${todoID}">
    <label class="custom-checkbox" for="${todoID}">
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="transparent"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg>
    </label>
    <label class="todo-text" for="${todoID}">
      ${todoText}
    </label>
    <button class="delete-button">
      <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#4b2e21bf"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
    </button>
  `
  const deleteButton = todoLI.querySelector(".delete-button");
  deleteButton.addEventListener("click", () =>{
    deleteTodoItem(taskIndex);
  })
  const checkbox = todoLI.querySelector("input");
  checkbox.addEventListener("change", ()=> {
    allToDos[taskIndex].completed = checkbox.checked;
    saveTodos();
  })
  checkbox.checked = task.completed
  return todoLI;
}

function deleteTodoItem(taskIndex) {
  allToDos = allToDos.filter((_, i)=> i !== taskIndex);
  saveTodos();
  updateTodoList();
}

function saveTodos() {
  const todoJson = JSON.stringify(allToDos);
  localStorage.setItem("todos", todoJson);
}

function getTodos() {
  const todos = localStorage.getItem("todos") || "[]";
  return JSON.parse(todos);
}