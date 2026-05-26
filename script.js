function addTask(){

let input = document.getElementById("taskInput");
let date = document.getElementById("dueDate");

let task = input.value;
let dueDate = date.value;

if(task===""){
    alert("Please enter a task!");
    return;
}

let li = document.createElement("li");

li.innerHTML = `
${task} 📅 ${dueDate}
<button onclick="this.parentElement.remove()">❌</button>
`;

li.onclick = function(){
    li.style.textDecoration = "line-through";
}

document.getElementById("taskList").appendChild(li);

input.value="";
date.value="";
}
function darkMode(){
document.body.classList.toggle("dark");
}
