// Este código se encarga de manejar la funcionalidad del menú móvil en la página web.
(function () {
    // Se obtienen los elementos del DOM correspondientes al menú, el botón de alternancia y el overlay. Se verifica 
    // si estos elementos existen antes de continuar con la funcionalidad y se guarda una referencia a ellos en variables.
    var menu = document.getElementById("menuMovil");
    var boton = document.getElementById("menuToggle");
    var overlay = document.getElementById("overlay");

    // Si alguno de los elementos no existe, se detiene la ejecución de la función para evitar errores.
    if (!menu || !boton || !overlay) {
        return;
    }

    // Se agrega un evento de clic al botón de alternancia del menú. Cuando se hace clic en el botón, se alterna la clase "activo"
    // en el menú y el overlay, mostrando u ocultando el menú móvil.
    boton.addEventListener("click", function () {
        menu.classList.toggle("activo");
        overlay.classList.toggle("activo");
    });

    // Se agrega un evento de clic al overlay. Cuando se hace clic en el overlay, se eliminan las clases "activo" del menú y el overlay,
    // cerrando el menú móvil.
    overlay.addEventListener("click", function () {
        menu.classList.remove("activo");
        overlay.classList.remove("activo");
    });
    
    // Se agrega un evento de teclado para escuchar la tecla "Escape". Si el menú está activo y se presiona la tecla "Escape",
    // se eliminan las clases "activo" del menú y el overlay, cerrando el menú móvil.
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("activo")) {
            menu.classList.remove("activo");
            overlay.classList.remove("activo");
        }
    });
})();
