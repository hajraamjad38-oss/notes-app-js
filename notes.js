let addbtn = document.getElementById("addbtn");
let closebtn = document.getElementById("closebtn");
let titlekey = document.getElementById("key");
let description = document.getElementById("textbox");
let addtaskbtn = document.getElementById("addnote");
let displaynote = document.querySelector(".noteadded");

// Function to create a note div
function createNote(note) {
  let div = document.createElement("div");
  div.classList.add("mynote");
  div.innerHTML = `
       <h2>${note.title}</h2>
       <p>${note.description}</p>
       <button class="deleteBtn">Delete</button>
  `;

  // Add delete functionality
  div.querySelector(".deleteBtn").addEventListener("click", function () {
    div.remove();
    // Remove from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => !(t.title === note.title && t.description === note.description));
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  displaynote.appendChild(div);
}

// Load notes from localStorage on page load
window.addEventListener("DOMContentLoaded", function () {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createNote(task));
});

// Show form
addbtn.addEventListener("click", function () {
  document.querySelector(".addtask").style.display = "block";
});

// Hide form
closebtn.addEventListener("click", function () {
  document.querySelector(".addtask").style.display = "none";
});

// Add new note
addtaskbtn.addEventListener("click", function () {
  if (!titlekey.value.trim() || !description.value.trim()) {
    alert("Please enter both title and description!");
    return;
  }

  let newNote = {
    title: titlekey.value,
    description: description.value
  };

  // Save to localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(newNote);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // Display on page
  createNote(newNote);

  // Clear and hide form
  document.querySelector(".addtask").style.display = "none";
  titlekey.value = "";
  description.value = "";
});
