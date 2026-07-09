// Esta función se encarga de manejar el inicio de sesión del usuario. 
// Al recibir los datos del usuario, los almacena en el sessionStorage para mantener la sesión activa durante la navegación.
function login(userData) {
    sessionStorage.setItem("auth_user", JSON.stringify(userData));
    sessionStorage.setItem("auth_type", "estudiante");
}
// En esta función, se verifica si el usuario está autenticado comprobando si existe información del usuario en el sessionStorage.
function isAuthenticated() {
    return sessionStorage.getItem("auth_user") !== null;
}
// En esta función, se obtiene la información del usuario autenticado desde el sessionStorage.
function getUserData() {
    var data = sessionStorage.getItem("auth_user");
    return data ? JSON.parse(data) : null;
}
