import region_comuna from "./region_comuna.js";




const validarForm = () => {
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let usuario = document.getElementById("usuario").value;
    let rut = document.getElementById("rut").value;
    let email = document.getElementById("email").value;
    let contraseña = document.getElementById("contrasenna").value;
    let contacto = document.getElementById("contacto").value;
    let tipo = document.getElementById("tipo").value;
    let comuna = document.getElementById("comuna").value;

    const errorNombre = document.getElementById("error-nombre");
    const errorApellido = document.getElementById("error-apellido");
    const errorUsuario = document.getElementById("error-usuario");
    const errorRut = document.getElementById("error-rut");
    const errorEmail = document.getElementById("error-email");
    const errorContraseña = document.getElementById("error-contrasenna");
    const errorContacto = document.getElementById("error-contacto");
    const errorTipo = document.getElementById("error-tipo");
    const errorComuna = document.getElementById("error-comuna");

    for (let error of document.getElementsByClassName("error")) {
        error.classList.remove('visible');
    }

    const validarNombre = (nombre) => nombre && nombre.length >= 4;
    const validarApellido = (apellido) => apellido && apellido.length >= 4;
    const validarUsuario = (usuario) => usuario && usuario.length >= 5;
    const validarRut = (rut) => rut && /^[0-9]+-[0-9kK]{1}$/.test(rut);
    const validarEmail = (email) => email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validarContraseña = (contraseña) => contraseña && contraseña.length >= 8 && /[A-Za-z]/.test(contraseña) && /\d/.test(contraseña);
    const validarContacto = (contacto) => contacto && /^\+569\d{8}$/.test(contacto);
    const validarTipo = (tipo) => tipo && tipo !== "seleccione";
    const validarComuna = (comuna) => comuna && comuna !== "seleccione";

    let comunaValida = false;
    for (let region in region_comuna) {
        if (region_comuna[region].includes(comuna)) {
            comunaValida = true;
        }
    }
    let isValid = true;
    if (!validarNombre(nombre)) {
        errorNombre.classList.add('visible');
        isValid = false;
    }
    if (!validarApellido(apellido)) {
        errorApellido.classList.add('visible');
        isValid = false;
    }
    if (!validarUsuario(usuario)) {
        errorUsuario.classList.add('visible');
        isValid = false;
    }
    if (!validarRut(rut)) {
        errorRut.classList.add('visible');
        isValid = false;
    }
    if (!validarEmail(email)) {
        errorEmail.classList.add('visible');
        isValid = false;
    }
    if (!validarContraseña(contraseña)) {
        errorContraseña.classList.add('visible');
        isValid = false;
    }
    if (!validarContacto(contacto)) {
        errorContacto.classList.add('visible');
        isValid = false;
    }
    if (!validarTipo(tipo)) {
        errorTipo.classList.add('visible');
        isValid = false;
    }
    if (!validarComuna(comuna)) {
        errorComuna.classList.add('visible');
        isValid = false;
    }
    if (isValid) {
        alert("Registro exitoso");
    }
}


const validarLogin = () => {
    document.getElementById("error-login").classList.remove('visible');
    let usuario = document.getElementById("usuarioLogin").value;
    let contraseña = document.getElementById("contrasenna").value;
    const errorLogin = document.getElementById("error-login");
    const validarUsuario = (usuario) => usuario && usuario.length >= 5;
    const validarContraseña = (contraseña) => contraseña && contraseña.length >= 8 && /[A-Za-z]/.test(contraseña) && /\d/.test(contraseña);

    if (!validarUsuario(usuario) || !validarContraseña(contraseña)) {
        errorLogin.classList.add('visible');
        return;
    } else {
        errorLogin.classList.remove('visible');
    }
    alert("Login exitoso");
}

const getActividades = () => {
    console.log(document.getElementById("data-actividades").getAttribute("data-actividades"));
    let dataActividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));

    console.log(dataActividades);

    if (dataActividades) {
        document.getElementById("total-actividades").textContent = dataActividades.length;
        let listado = document.getElementById("lista-actividades");
        listado.innerHTML = "";
        dataActividades.forEach(act => {
            listado.innerHTML += `<div class="actividad-item" id="actividad-${act.id}">\n<span class="tipo">${act.tipo.toUpperCase()}</span>\n<span class="nombre">${act.nombre}</span>\n<span> — ${act.dias} ${act.horaInicio} - ${act.duracion}</span><button class="eliminar" onclick="eliminarActividad('${act.dias}', '${act.horaInicio}')">Eliminar</button><button id="mostrar-${act.id}" class="mostrar" onclick="mostrarActividad('${act.dias}', '${act.horaInicio}')">Mostrar</button>\n</div>`;
        });
    } else {
        alert("No se ha iniciado sesión");
    }
}

async function eliminarActividad(dias, horaInicio) {
    let currentUser = document.getElementById("data-usuario").getAttribute("data-usuario");
    let dataActividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));
    if (currentUser && dataActividades) {
        dataActividades = dataActividades.filter(act => !(act.dias === dias && act.horaInicio === horaInicio));
        const respuesta = await fetch("/actividades", {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                dias: dias,
                horaInicio: horaInicio
            })
        });

        const data = await respuesta.json();
        document.getElementById("data-actividades")
            .setAttribute(
                "data-actividades",
                JSON.stringify(dataActividades)
            );

        getActividades();
    } else {
        alert("No se ha iniciado sesión");
    }
}

const agregarActividad = () => {
    let currentUser = document.getElementById("data-usuario").getAttribute("data-usuario");
    let dataActividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));
    if (currentUser && dataActividades) {
        let nombre = document.getElementById("nombre-actividad").value;
        let tipo = document.getElementById("tipo-actividad").value;
        let dias = Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(d => d.value);
        let horaInicio = document.getElementById("hora-inicio").value;
        let horaFin = document.getElementById("hora-fin").value;
        let archivo = document.getElementById("archivo").files[0];
        let url = document.getElementById("url").value;
        
        const validarNombre = (nombre) => nombre && nombre.length >= 3;
        const validarTipo = (tipo) => tipo && tipo !== "seleccione";
        const validarDias = (dias) => dias && dias.length > 0;
        const validarHoras = (horaInicio, horaFin) => horaInicio && horaFin && horaInicio < horaFin;
        const validarArchivo = (archivo) => archivo && (archivo.type.startsWith("image/") || archivo.type.startsWith("video/"));
        const validarURL = (url) => url && /^https?:\/\/[^\s$.?#].[^\s]*$/.test(url);

        let isValid = true;
        for (let act of dataActividades) {
            if (act.dias === dias && act.horaInicio === horaInicio) {
                document.getElementById("error-horario").classList.add('visible');
                isValid = false;
                break;
            }
        }
        
        if (!validarNombre(nombre)) {
            document.getElementById("error-nombre-actividad").classList.add('visible');
            isValid = false;
        }
        if (!validarTipo(tipo)) {
            document.getElementById("error-tipo-actividad").classList.add('visible');
            isValid = false;
        }
        if (!validarDias(dias)) {
            document.getElementById("error-dias-actividad").classList.add('visible');
            isValid = false;
        }
        if (!validarHoras(horaInicio, horaFin)) {
            document.getElementById("error-horario").classList.add('visible');
            isValid = false;
        }
        if (!validarArchivo(archivo)) {
            document.getElementById("error-archivo-actividad").classList.add('visible');
            isValid = false;
        }
        if (!validarURL(url)) {
            document.getElementById("error-url-actividad").classList.add('visible');
            isValid = false;
        }
        if (!isValid) {
            return;
        }

        const nuevaActividad = { nombre, tipo, dias, horaInicio, horaFin, archivo: archivo, url };
        dataActividades.push(nuevaActividad);
        getActividades();
    } else {
        alert("No se ha iniciado sesión");
    }
}

const chartContainer = document.getElementById("grafico-actividades");

const renderChart = () => {
    let actividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));
    const data = {}
    

    for (let act of actividades) {
        console.log("Actividad:", act); 
        if (!data[act.tipo]) {
            data[act.tipo] = 0;
        }
        data[act.tipo] += 1;
    }
    
    const tipos = Object.keys(data);
    const horas = Object.values(data);
    const chartData = {
        labels: tipos,
        datasets: [{
            label: 'Participantes por Tipo de Actividad',
            data: horas,
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
        }]
    };
    const chart = new Chart(chartContainer, {
        type: 'bar',
        data: chartData,
        options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
}

const filtrarIntegrantes = () => {
    let lista = document.getElementById("data-integrantes").getAttribute("data-integrantes");
    lista = JSON.parse(lista);    
    
    
    
    
    
    document.getElementById("lista-integrantes").innerHTML = "<div class='integrante-header'><span class='nombre'>Nombre Apellido </span><span class='tipo'> Funcion</span><span class='contacto'> Contacto</span><span class='email'> Email</span></div>";
    lista.map(u => {
        const contenedor = document.createElement("div");
        contenedor.classList.add("integrante-item");
        contenedor.innerHTML = `<span class="nombre">${u.nombre} ${u.apellido} </span><span class="tipo">${u.tipo} </span><span class="contacto">${u.contacto}</span> <span class="email">${u.email}</span><a href="/more_info/${u.id}" class="mas-info">Más info</a>`;
        document.getElementById("lista-integrantes").appendChild(contenedor);
    });
}

const cambiarPagina = (incremento) => {
    const page = document.getElementById("page-input");

    let newPage = parseInt(page.value) + incremento;
    if (newPage < 1) newPage = 1;
    document.getElementById("page-input").value = newPage;
    
    document.getElementById("pagina-actual").textContent = "Página " + newPage;
    document.getElementById("filtro-integrantes").submit();

    
    
}

const mostrarActividad = (dias, horaInicio) => {
    let dataActividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));
    const actividad = dataActividades.find(act => act.dias === dias && act.horaInicio === horaInicio);
    if (actividad) {

        let linea = document.getElementById(`actividad-${actividad.id}`);
        if (linea.querySelector(".actividad-detalles")) {
            linea.removeChild(linea.querySelector(".actividad-detalles"));
            return;
        }
        linea.innerHTML += `<div class="actividad-detalles"><p><strong>Nombre:</strong> ${actividad.nombre}</p><p><strong>Tipo:</strong> ${actividad.tipo}</p><p><strong>Días:</strong> ${actividad.dias}</p><p><strong>Horario:</strong> ${actividad.horaInicio}</p><p><strong>Duración:</strong> ${actividad.duracion}</p><p><strong>URL:</strong> <a href="${actividad.url}" target="_blank">${actividad.url}</a></p><p><strong>Descripción:</strong> ${actividad.descripcion}</p><p><strong>Fotos:</strong></p><ul>` + actividad.fotos.map(foto => `<li><img src="/static/uploads/${foto.ruta_archivo}" alt="${foto.nombre_archivo}" style="max-width: 100px; max-height: 100px;" /></li>`).join('') + `</ul></div>`;

    }
}

for (let error of document.getElementsByClassName("error")) {
    error.classList.remove('visible');
}

if (document.title === "Mis Actividades" || document.title === "Mas Info") {
    getActividades();
    for (let actividad of document.getElementsByClassName("actividad-item")) {
        actividad.addEventListener("click", () => {
            const dias = actividad.querySelector(".dias").textContent;
            const horaInicio = actividad.querySelector(".hora-inicio").textContent;
            mostrarActividad(dias, horaInicio);
        });
    }
} else if (document.title === "Gráfico de Actividades") {
    renderChart();
    const totalUsuarios = document.getElementById("data-usuarios").getAttribute("total-usuarios");
    const totalAlumnos = document.getElementById("data-usuarios").getAttribute("total-alumnos");
    const totalProfesores = document.getElementById("data-usuarios").getAttribute("total-profesores");
    const totalFuncionarios = document.getElementById("data-usuarios").getAttribute("total-funcionarios");
    document.getElementById("total-usuarios").textContent = totalUsuarios;
    document.getElementById("total-alumnos").textContent = totalAlumnos;
    document.getElementById("total-profesores").textContent = totalProfesores;
    document.getElementById("total-funcionarios").textContent = totalFuncionarios;
} else if (document.title === "Integrantes") {
    
    filtrarIntegrantes();
} else if (document.title === "Registro") {
    const select = document.getElementById("comuna-select");

    region_comuna.regiones.forEach(region => {

        const grupo = document.createElement("optgroup");

        grupo.label = region.nombre;

        region.comunas.forEach(comuna => {

            const option = document.createElement("option");

            option.value = comuna.nombre;
            option.textContent = comuna.nombre;

            grupo.appendChild(option);
        });

        select.appendChild(grupo);
    });
}

window.validarForm = validarForm;
window.validarLogin = validarLogin;
window.agregarActividad = agregarActividad;
window.cambiarPagina = cambiarPagina;
window.filtrarIntegrantes = filtrarIntegrantes;
window.eliminarActividad = eliminarActividad;
window.getActividades = getActividades;
window.renderChart = renderChart;
window.mostrarActividad = mostrarActividad;

