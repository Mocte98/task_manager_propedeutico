const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

//Event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const listItemContainer = document.createElement("div");
  listItemContainer.classList.add("list-element-container");
  const taskItem = `
           <li class="list-element">${input.value}</li>
          <div class="button-container">
            <button>Editar</button>
            <button>Eliminar</button>
          </div>
        `;
  listItemContainer.innerHTML = taskItem;
  list.appendChild(listItemContainer);

  input.value = "";
});