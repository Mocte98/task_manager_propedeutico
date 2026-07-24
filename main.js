const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

//Event, en este caso queremos escuchar al boton, pero se ejecuta el form cuando se ejecuta el boton
form.addEventListener("submit", (e) => {
    e.preventDefault();
    //click muestra la cantidad de clicks hechos en el boton
    console.log("CLICK");
    console.log(input.value)
});
