const inputBox = document.getElementById("input-box");
const list = document.getElementById("list-container");
const priority = document.getElementById("priority");

function addTask(){
    if(inputBox.value.trim() === "") return;

    const li = document.createElement("li");
    li.textContent = inputBox.value;
    li.classList.add(priority.value);

    // Edit button
    const editSpan = document.createElement("span");
    editSpan.textContent = "✎";
    editSpan.classList.add("edit");
    li.appendChild(editSpan);

    // Delete button
    const delSpan = document.createElement("span");
    delSpan.textContent = "✕";
    delSpan.classList.add("delete");
    li.appendChild(delSpan);

    list.appendChild(li);
    inputBox.value = "";

    updateStats();
}

list.addEventListener("click", function(e){
    const li = e.target.parentElement;

    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
    }
    else if(e.target.classList.contains("delete")){
        li.remove();
    }
    else if(e.target.classList.contains("edit")){
        const currentText = li.childNodes[0].nodeValue;
        const newText = prompt("Edit task:", currentText);
        if(newText !== null && newText.trim() !== ""){
            li.childNodes[0].nodeValue = newText;
        }
    }

    updateStats();
});

function updateStats(){
    const total = list.children.length;
    const done = document.querySelectorAll(".checked").length;

    document.getElementById("total").innerText = total;
    document.getElementById("done").innerText = done;
    document.getElementById("left").innerText = total - done;
}

function clearDone(){
    document.querySelectorAll(".checked").forEach(task => task.remove());
    updateStats();
}
