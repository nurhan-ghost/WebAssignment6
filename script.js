
console.log("Student: Нурхан Турганбек | Group: SE-2435");
alert("Hello, Formula 1 World!");


let driver = "Charles Leclerc";
let team = "Ferrari";
let lapTime = 1.23;
let position = 2;
let hasFastestLap = true;

console.log("Driver:", driver);
console.log("Team:", team);
console.log("Lap time:", lapTime, "minutes");
console.log("Position:", position);
console.log("Fastest lap:", hasFastestLap);

let message = driver + " from " + team + " finished P" + position;
console.log(message);

console.log("Average speed example:", (300 + 320 + 310) / 3, "km/h");

document.getElementById("showWinnerBtn").onclick = function() {
  document.getElementById("raceResult").textContent =
    "Max Verstappen won the last race at Suzuka!";
};

const box = document.getElementById("styleBox");
document.getElementById("bgBtn").onclick = function() {
  box.style.backgroundColor =
    box.style.backgroundColor === "red" ? "#222" : "red";
};
document.getElementById("fontBtn").onclick = function() {
  box.style.fontSize = box.style.fontSize === "24px" ? "16px" : "24px";
};

const driverList = document.getElementById("driverList");
document.getElementById("addDriverBtn").onclick = function() {
  let li = document.createElement("li");
  li.textContent = "New F1 Driver";
  driverList.appendChild(li);
};
document.getElementById("removeDriverBtn").onclick = function() {
  if (driverList.lastElementChild) {
    driverList.removeChild(driverList.lastElementChild);
  }
};

const colorBox = document.getElementById("colorBox");
colorBox.addEventListener("mouseover", function() {
  colorBox.style.backgroundColor = "red";
});
colorBox.addEventListener("mouseout", function() {
  colorBox.style.backgroundColor = "silver";
});

const input = document.getElementById("driverInput");
const display = document.getElementById("displayDriver");
input.addEventListener("keyup", function() {
  display.textContent = "Your favorite driver: " + input.value;
});

document.getElementById("fanForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let team = document.getElementById("team").value.trim();
  let errorMsg = document.getElementById("formError");

  if (!name || !email || !team) {
    errorMsg.textContent = "Please fill all fields to join the F1 Fan Club!";
  } else {
    errorMsg.textContent = "";
    alert("Welcome to the F1 Fan Club, " + name + "!");
    this.reset();
  }
});

let tasks = [];
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoList = document.getElementById("todoList");

addTaskBtn.onclick = function() {
  let taskText = taskInput.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;

  let delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.style.marginLeft = "10px";
  delBtn.onclick = () => {
    todoList.removeChild(li);
  };

  li.onclick = () => {
    li.classList.toggle("completed");
  };

  li.appendChild(delBtn);
  todoList.appendChild(li);
  tasks.push(taskText);
  taskInput.value = "";
};
