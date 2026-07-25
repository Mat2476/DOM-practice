//1- ELEMENTOS INPLEMENTADOS EN EL DOM
const inputText = document.querySelector("#input-text");

const btnAzul = document.querySelector("#btn-azul");
const btnRojo = document.querySelector("#btn-rojo");

const btnCrear = document.querySelector("#btn-crear");
const contenedor = document.querySelector("#contenedor-tarjetas");

//variable globaless
let colorSeleccionado = "White";


//2- EVENTOS DE MOUSE
//Cambiar el color seleccionado usando funciones de flecha inline
btnAzul.addEventListener("click", () => {
    colorSeleccionado = "Blue";
    //cambiar el estilo inline dle input
    inputText.style.borderColor = "blue" ;
});
btnRojo.addEventListener("click", () => {
    colorSeleccionado = "Crimson";
    inputText.style.borderColor = "Crimson";
})

//3- VENTOS DE TECLADO
//Cada vez que el usuario quita la tecla dentro del input
inputText.addEventListener("keyup", (e) =>{
    if (e.key === "Enter"){
        //Si presiona la letra Enter, llamamos a la funcion encargada de crear
        crearNuevaTarjeta();
    }
});
//Vinculamos tambien el boton de "Crear" para que haga lo mismo al click
btnCrear.addEventListener("click", crearNuevaTarjeta);

// 4 FUNCION PARA MANIPULAR EL DOM
function crearNuevaTarjeta(){

    //Extraemos el texto del input
    const textUsuario = inputText.value.trim();

    //validacion, si esta vacio no hacemos nada.
    if(textUsuario === ""){
        alert("Por favor ingrese algo!!!");
        return;
    }

    //1--------------------------------------------
    // Creacion en memoria: Creamos el div en la tarjeta y un elemento h4 para el titulo
    const nuevaTarjeta = document.createElement("div");
    const tituloTarjeta = document.createElement("h4");

    // Alteracion dle elemento: añadimos estilos, clases y contenido
    nuevaTarjeta.classList.add("tarjeta");
    nuevaTarjeta.style.backgroundColor = colorSeleccionado; 
    tituloTarjeta.textContent = textUsuario;

    // Metemos el h4 dentro de la tarjeta;
    nuevaTarjeta.appendChild(tituloTarjeta);
    

    //Agregar evento a un elemento dinamico

    //Qeeremos que si usuario le hace click a la tarjeta creada, esta se elimine del mapa
    nuevaTarjeta.addEventListener("click", (e) => {
        //e.currentTarger es la tarjeta a la que se hizo click
        //removechild elimino al hijo directamente del dom
        contenedor.removeChild(e.currentTarget);
    });

    contenedor.appendChild(nuevaTarjeta)
    inputText.value = "";
}


