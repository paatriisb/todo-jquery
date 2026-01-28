// EJERCICIO 1
// Array para almacenar las tareas
let todos = [];
let nextId = 1;
let currentFilter = "all";

// Función para añadir una tarea
function addTodo(text) {
  // Validar que no esté vacío
  if (!text) {
    alert("El texto de la tarea no puede estar vacío");
    return;
  }

  // Crear objeto TODO
  const todo = {
    id: nextId++,
    text: text,
    completed: false,
  };

  // Añadir al array
  todos.push(todo);

  // Renderizar lista
  renderTodos();

  // Limpiar input usando jQuery
  $("#todoInput").val("");

  // RETO 5
  $("#todoList li:last-child").hide().fadeIn(400);

  // RETO 3
  saveTodosToLocalStorage();
}

// EJERCICIO 2
function renderTodos() {
  // 1. Obtener las tareas filtradas
  const filteredTodos = getFilteredTodos();
  // 2. Limpiar la lista actual
  $("#todoList").empty();
  // 3. Por cada tarea filtrada, crear el HTML
  filteredTodos.forEach((todo) => {
    // Crear el <li> con jQuery
    const li = $("<li>").addClass("todo-item").attr("data-id", todo.id);
    // Si está completada, añadir clase
    if (todo.completed) {
      li.addClass("completed");
    }
    // Crear checkbox
    const checkbox = $("<input>")
      .attr("type", "checkbox")
      .addClass("todo-checkbox")
      .prop("checked", todo.completed);
    // Crear span con texto
    const span = $("<span>").addClass("todo-text").text(todo.text);
    // Crear botón eliminar
    const deleteBtn = $("<button>").addClass("delete-btn").text("Eliminar");
    // Añadir todo al <li>
    li.append(checkbox, span, deleteBtn);
    // Añadir <li> a la lista
    $("#todoList").append(li);
  });
  // 4. Actualizar estadísticas
  updateStats();
}

// Función para obtener tareas filtradas
function getFilteredTodos() {
  if (currentFilter === "all") return todos;
  if (currentFilter === "active") return todos.filter((t) => !t.completed);
  if (currentFilter === "completed") return todos.filter((t) => t.completed);
}

// Función para actualizar estadísticas
function updateStats() {
  const active = todos.filter((t) => !t.completed).length;
  // comentamos esta línea del ejercicio 2: $("#stats").text(active + " tareas pendientes");
  // RETO 4
  $("#stats").fadeOut(200, function () {
    $(this)
      .text(active + " tareas pendientes")
      .fadeIn(200);
  });
}

// RETO 3
function saveTodosToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodosFromLocalStorage() {
  const stored = localStorage.getItem("todos");
  if (stored) {
    todos = JSON.parse(stored);
    nextId = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
    renderTodos();
  }
}

// EJERCICIO 3
// Document ready: se ejecuta cuando el DOM está listo
$(document).ready(function () {
  // RETO 3
  loadTodosFromLocalStorage();

  // Evento: Añadir tarea con botón
  $("#addBtn").click(function () {
    const text = $("#todoInput").val().trim();
    addTodo(text);
  });
  // Evento: Añadir tarea con Enter
  $("#todoInput").keypress(function (e) {
    if (e.key === "Enter") {
      const text = $(this).val().trim();
      addTodo(text);
    }
  });
  // Evento: Toggle completada (delegación de eventos)
  $("#todoList").on("change", ".todo-checkbox", function () {
    // Obtener el ID de la tarea
    const id = parseInt($(this).closest(".todo-item").data("id"));
    // Buscar la tarea y cambiar su estado
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      renderTodos();
      // RETO 3
      saveTodosToLocalStorage();
    }
  });
  // Evento: Eliminar tarea (delegación de eventos)
  $("#todoList").on("click", ".delete-btn", function () {
    // Obtener el ID
    const id = parseInt($(this).closest(".todo-item").data("id"));
    // Añadir animación de salida
    const li = $(this).closest(".todo-item");
    li.addClass("removing");
    // Después de la animación, eliminar del array
    setTimeout(() => {
      todos = todos.filter((t) => t.id !== id);
      renderTodos();
      // RETO 3
      saveTodosToLocalStorage();
    }, 300);
  });
  // Evento: Cambiar filtro
  $(".filter-btn").click(function () {
    // Quitar clase active de todos
    $(".filter-btn").removeClass("active");
    // Añadir clase active al clickeado
    $(this).addClass("active");
    // Actualizar filtro actual
    currentFilter = $(this).data("filter");
    // Re-renderizar
    renderTodos();
  });
  // Evento: Limpiar completadas
  $("#clearBtn").click(function () {
    todos = todos.filter((t) => !t.completed);
    // RETO 3
    saveTodosToLocalStorage();

    renderTodos();
  });
});

// EJERCICIO 4
$("#loadBtn").click(function () {
  // Deshabilitar el botón mientras carga
  $(this).prop("disabled", true).text("Cargando...");
  // Petición AJAX con jQuery
  $.ajax({
    url: "tareas.json",
    method: "GET",
    dataType: "json",
    success: function (data) {
      // Añadir las tareas cargadas al array
      data.forEach((todo) => {
        todo.id = nextId++;
        todos.push(todo);
      });
      // Re-renderizar
      renderTodos();
      // RETO 3
      saveTodosToLocalStorage();

      // Restaurar botón
      $("#loadBtn").prop("disabled", false).text("Tareas cargadas!");
    },
    error: function () {
      alert("Error al cargar las tareas");
      $("#loadBtn").prop("disabled", false).text("Error - Reintentar");
    },
  });
});

// EJERCICIO 5
// En la función addTodo, después de append:
$("#todoList li:last-child").hide().fadeIn(400);
// Al limpiar completadas, añade animación:
$("#clearBtn").click(function () {
  // Seleccionar completadas
  const $completed = $(".todo-item.completed");
  // Animación de salida
  $completed.fadeOut(300, function () {
    // Una vez terminada la animación, eliminar del array
    todos = todos.filter((t) => !t.completed);
    renderTodos();
    // RETO 3
    saveTodosToLocalStorage();
  });
});

// RETO 2
$("#todoInput").on("keyup", function () {
  const search = $(this).val().toLowerCase();
  $("#todoList li").each(function () {
    const text = $(this).find(".todo-text").text().toLowerCase();
    $(this).toggle(text.includes(search));
  });
});

// Mostrar/ocultar
$("#elemento").show();
$("#elemento").hide();
// Fade
$("#elemento").fadeIn();
$("#elemento").fadeOut();
$("#elemento").fadeToggle();
// Slide
$("#elemento").slideDown();
$("#elemento").slideUp();
$("#elemento").slideToggle();
// Animaciones personalizadas
$("#elemento").animate(
  {
    opacity: 0.5,
    left: "50px",
  },
  500,
);

// RETO 1
$("#todoList").on("dblclick", ".todo-text", function () {
  const span = $(this);
  const li = span.closest(".todo-item");
  const id = parseInt(li.data("id"));
  const todo = todos.find((t) => t.id === id);

  if (li.find("input.edit-input").length) return;

  const input = $('<input type="text" class="edit-input">').val(todo.text);
  span.replaceWith(input);
  input.focus();

  input.keypress(function (e) {
    if (e.key === "Enter") {
      const newText = input.val().trim();
      if (newText) {
        todo.text = newText;
        saveTodosToLocalStorage();
        renderTodos();
      } else {
        alert("El texto no puede estar vacío");
      }
    }
  });

  input.blur(function () {
    renderTodos();
  });
});
