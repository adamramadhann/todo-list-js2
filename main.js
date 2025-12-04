const inputTodo = document.getElementById("input-todo");
const btnTambah = document.getElementById("btn-tambah-todo");
const listTodo = document.getElementById("list-todo");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodo()

function renderTodo() {
    listTodo.innerHTML = "";

    todos.forEach((data, index) => {
        const li = document.createElement("li");

        li.className = "flex items-center justify-between w-full p-3 bg-gray-200 rounded-md";

        li.innerHTML = `
            <span class="">${data.text}</span>
            <div>
                <button 
                    class="p-2 border border-gray-400 rounded-md text-sm bg-green-200 hover:bg-green-300 hover:cursor-pointer" 
                >
                    ⭕️
                </button>
                <button
                    class="p-2 border border-gray-400 rounded-md text-sm bg-red-200 hover:bg-red-300 hover:cursor-pointer" 
                >
                    ❌
                </button>
            </div>
        `

        listTodo.appendChild(li)

    })
}


function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos))
}

btnTambah.addEventListener("click", () => {
    const text = inputTodo.value.trim();

    if(text === "") return alert("input nama barang list, tidak boleh kosong !!")

    todos.push({
        text : text,
        done : false
    });

    inputTodo.value = ""
    saveTodo();
    renderTodo();
})