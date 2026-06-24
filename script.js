function addTask(){

let task =
document.getElementById("taskInput").value;

let date =
document.getElementById("taskDate").value;

let time =
document.getElementById("taskTime").value;

if(task===""){
alert("Enter a task");
return;
}

let li =
document.createElement("li");

li.innerHTML = `
${task}
<br>
📅 ${date}
⏰ ${time}

<br><br>

<button onclick="completeTask(this)">
Complete</button>

<button onclick="editTask(this)">
Edit</button>

<button onclick="deleteTask(this)">
Delete</button>
`;

document.getElementById("taskList")
.appendChild(li);

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
document.getElementById("taskTime").value="";
}

function completeTask(btn){

btn.parentElement.classList.toggle(
"completed"
);

}

function editTask(btn){

let taskText =
prompt(
"Edit Task",
btn.parentElement.firstChild.textContent
);

if(taskText){
btn.parentElement.firstChild.textContent =
taskText;
}

}

function deleteTask(btn){

btn.parentElement.remove();

}