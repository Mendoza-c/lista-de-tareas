const lista = document.getElementById("listaTareas");

function agregarTarea(){

    const input = document.getElementById("tarea");
    const texto = input.value.trim();

    if(texto === ""){
        alert("Escribe una tarea");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = texto;

    span.onclick = function(){
        span.classList.toggle("completada");
    };

    const botones = document.createElement("div");
    botones.className = "botones";

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "editar";

    btnEditar.onclick = function(){

        let nuevoTexto = prompt("Editar tarea", span.textContent);

        if(nuevoTexto !== null && nuevoTexto.trim() !== ""){
            span.textContent = nuevoTexto;
        }

    };

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.className = "eliminar";

    btnEliminar.onclick = function(){
        lista.removeChild(li);
    };

    botones.appendChild(btnEditar);
    botones.appendChild(btnEliminar);

    li.appendChild(span);
    li.appendChild(botones);

    lista.appendChild(li);

    input.value = "";
    input.focus();

}