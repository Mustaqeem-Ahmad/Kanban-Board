// Columns
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const review = document.querySelector("#review");
const done = document.querySelector("#done");

const columns = document.querySelectorAll(".task-column");


// ------------------ LOCAL STORAGE SYSTEM ------------------ //

function saveToLocalStorage() {
    const data = {
        todo: todo.innerHTML,
        progress: progress.innerHTML,
        review: review.innerHTML,
        done: done.innerHTML
    };

    localStorage.setItem("kanbanData", JSON.stringify(data));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem("kanbanData");
    if (!saved) return;

    const data = JSON.parse(saved);

    todo.innerHTML = data.todo;
    progress.innerHTML = data.progress;
    review.innerHTML = data.review;
    done.innerHTML = data.done;

    // Load hone ke baad sare tasks ko drag events wapas attach karo
    document.querySelectorAll(".task").forEach(task => {
        attachDragEvents(task);

        // delete button restore
        const del = task.querySelector(".delete");
        if (del) {
            del.addEventListener("click", () => {
                task.remove();
                updateCounts();
                saveToLocalStorage();
            });
        }
    });

    updateCounts();
}

loadFromLocalStorage();




// ------------------ TASK COUNT LOGIC ------------------ //

function updateCounts() {
    document.querySelector("#todo-count").textContent =
        todo.querySelectorAll(".task").length;

    document.querySelector("#progress-count").textContent =
        progress.querySelectorAll(".task").length;

    document.querySelector("#review-count").textContent =
        review.querySelectorAll(".task").length;

    document.querySelector("#done-count").textContent =
        done.querySelectorAll(".task").length;
}



// ------------------ DRAG EVENT SYSTEM ------------------ //

function attachDragEvents(task) {
    task.addEventListener("dragstart", () => {
        task.classList.add("hover-over");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("hover-over");
        columns.forEach(col => col.classList.remove("highlight"));
        updateCounts();
        saveToLocalStorage();
    });
}

// Existing tasks ke liye events
document.querySelectorAll(".task").forEach(task => attachDragEvents(task));




// ------------------ COLUMN DRAG LOGIC ------------------ //

columns.forEach(column => {

    column.addEventListener("dragover", (e) => {
        e.preventDefault();

        const draggingTask = document.querySelector(".hover-over");

        column.classList.add("highlight");

        if (draggingTask) column.appendChild(draggingTask);
    });

    column.addEventListener("dragleave", () => {
        column.classList.remove("highlight");
    });

    column.addEventListener("drop", () => {
        column.classList.remove("highlight");
        updateCounts();
        saveToLocalStorage();
    });
});




// ------------------ MODAL & ADD TASK LOGIC ------------------ //

const toggleModalButton = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalbg = document.querySelector(".modal .bg");
const addTaskButton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalbg.addEventListener("click", () => {
    modal.classList.remove("active");
});


addTaskButton.addEventListener("click", () => {
    const titleInput = document.querySelector("#task-title-input");
    const descInput = document.querySelector("#task-desc-input");

    const title = titleInput.value;
    const desc = descInput.value;

    if (title.trim() === "") return;

    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", true);

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button class="delete">Delete</button>
    `;

    todo.appendChild(div);

    // Drag functionality
    attachDragEvents(div);

    // Delete functionality
    div.querySelector(".delete").addEventListener("click", () => {
        div.remove();
        updateCounts();
        saveToLocalStorage();
    });

    modal.classList.remove("active");

    // ⭐ Input fields clear
    titleInput.value = "";
    descInput.value = "";

    updateCounts();
    saveToLocalStorage();
});


// Initial count update
updateCounts();
