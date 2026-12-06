// Mengambil elemen HTML
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");
const emptyMessage = document.getElementById("empty-message");
const filterButtons = document.querySelectorAll(".filter-btn");

// Mengambil data dari Local Storage
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Menyimpan data ke Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Menambahkan tugas baru
function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();
}

// Menghapus tugas
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

// Mengubah status tugas
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }

        return todo;
    });

    saveTodos();
    renderTodos();
}

// Menampilkan tugas berdasarkan filter
function renderTodos() {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    } else if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (todo.completed) {
            li.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", "Tandai tugas selesai");

        checkbox.addEventListener("change", () => {
            toggleTodo(todo.id);
        });

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Hapus";

        deleteButton.addEventListener("click", () => {
            deleteTodo(todo.id);
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        todoList.appendChild(li);
    });

    // Memperbarui jumlah tugas
    const completedTodos = todos.filter(todo => todo.completed).length;

    taskCount.textContent = `${todos.length} tugas`;
    completedCount.textContent = `${completedTodos} selesai`;

    // Menampilkan pesan jika tidak ada tugas
    emptyMessage.style.display =
        filteredTodos.length === 0 ? "block" : "none";
}

// Event ketika form dikirim
todoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        return;
    }

    addTodo(text);
    todoInput.value = "";
    todoInput.focus();
});

// Event untuk tombol filter
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTodos();
    });
});

// Menampilkan tugas ketika halaman pertama kali dibuka
renderTodos();
