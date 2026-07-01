const inputBuscador = document.getElementById('buscador-input');
const lista = document.getElementById('resultado-lista')

window.ultimaBusqueda = "";

let crearlista = (listaNueva, regex, destacador) => {
    while(lista.firstChild){
        lista.removeChild(lista.firstChild)
    };

    if (listaNueva.length === 0){
        lista.hidden = false;
        lista.innerHTML = "<h2>No se encontraron resultados</h2>";
        return;
    };
    
    

    for(const act of listaNueva){
        const actividad = document.createElement('div');
        actividad.className = "actividad-box";
        actividad.id = "actividad-" + act.id;

        const nombre = document.createElement("h2");
        nombre.innerHTML = act.nombre.replace(regex, destacador);

        const fechaLugar = document.createElement("p");
        fechaLugar.innerHTML = "Día: " + act.dia + " " + act.horaInicio + " | Lugar:" + act.comuna.replace(regex, destacador);

        const miembro = document.createElement("p");
        miembro.textContent = "Miembro: " + act.miembro;

        const tipo = document.createElement("p");
        tipo.textContent = "Tipo: " + act.tipo;

        const descripcion = document.createElement("p");
        descripcion.innerHTML = act.descripcion.replace(regex, destacador);

        const nota = document.createElement('span');
        if (act.nota !== 0){
            nota.textContent = "nota: " + act.nota;
        } else {
            nota.textContent = "nota: - ";
        };
        const formulario = document.createElement('form');

        formulario.innerHTML  = "<div id='formulario-nota' class='grupo-input'>\n\
        <div id='nota-"+ act.id +"'>\n\
        <label>Evaluar</label>\n\
        <span class='error' id='error-nota-"+ act.id +"'>La nota debe ser un numero entero entre 1 y 7.</span>\n\
        <input id='nota-input-" + act.id + "' type='number' placeholder='-' required></input>\n\
        </div>\n\
        <button type='button' onclick='crearNota("+ act.id +")'>Enviar</button>\n";

        actividad.appendChild(nombre);
        actividad.appendChild(fechaLugar);
        actividad.appendChild(miembro);
        actividad.appendChild(tipo);
        actividad.appendChild(descripcion);
        actividad.appendChild(nota);
        actividad.appendChild(formulario);
        lista.appendChild(actividad);
    };

    lista.hidden = false;

};

async function buscarInput(evento)  {
    const input = evento.target.value.trim();

    if(input.length < 3){
        lista.innerHTML = "";
        lista.hidden = true;
        return;
    };

    const regex = new RegExp(input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), "gi");
    const destacador = `<span class="highlight">${input}</span>`;


    await fetch(`${window.origin}/get-actividades/${input}`, {
        mode: 'cors', credentials: 'include'
    })
        .then((response) => {
            if(!response.ok){
                throw new Error("Network response was not ok");
                
            }
            return response.json();
        })
        .then((fetchResponse) => {
            crearlista(fetchResponse["data"], regex, destacador);
        })
        .catch((error) => {
            console.error(
                "There has been a problem with your fetch operation:",
                error
            );
        });
};

inputBuscador.addEventListener('input', (e) => {
    const input = e.target.value.trim();
    window.ultimaBusqueda = input;
    buscarInput(e);
});
