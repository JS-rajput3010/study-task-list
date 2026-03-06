function addTask(){

let input = document.getElementById("taskInput")
let taskText = input.value

if(taskText === ""){
alert("Enter a task")
return
}

let li = document.createElement("li")

let taskSpan = document.createElement("span")
taskSpan.textContent = taskText
taskSpan.className = "task"

let rightDiv = document.createElement("div")
rightDiv.className = "right"

let emoji = document.createElement("span")

let checkbox = document.createElement("input")
checkbox.type = "checkbox"

checkbox.onclick = function(){

if(checkbox.checked){

taskSpan.classList.add("completed")
emoji.textContent = "✅"

}else{

taskSpan.classList.remove("completed")
emoji.textContent = ""

}

}

rightDiv.appendChild(emoji)
rightDiv.appendChild(checkbox)

li.appendChild(taskSpan)
li.appendChild(rightDiv)

document.getElementById("taskList").appendChild(li)

input.value=""
}