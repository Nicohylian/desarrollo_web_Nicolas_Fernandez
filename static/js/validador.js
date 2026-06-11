import region_comuna from "./region_comuna.js";


const evitarInyeccion = (input) => input.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;");

const validarRegistroForm = () => {
    let nombre = document.getElementById("nombre-input").value;
    let apellido = document.getElementById("apellido-input").value;
    let rut = document.getElementById("rut-input").value;
    let email = document.getElementById("email-input").value;
    let contacto = document.getElementById("contacto-input").value;
    let tipo = document.getElementById("tipo-input").value;
    let comuna = document.getElementById("comuna-input").value;

    console.log("Validando registro con:", { nombre, apellido, rut, email, contacto, tipo, comuna });

    const errorNombre = document.getElementById("error-nombre");
    const errorApellido = document.getElementById("error-apellido");
    const errorRut = document.getElementById("error-rut");
    const errorEmail = document.getElementById("error-email");
    const errorContacto = document.getElementById("error-contacto");
    const errorTipo = document.getElementById("error-tipo");
    const errorComuna = document.getElementById("error-comuna");

    for (let error of document.getElementsByClassName("error")) {
        error.classList.remove('visible');
    }

    const validarNombre = (nombre) => nombre && nombre.length >= 4;
    const validarApellido = (apellido) => apellido && apellido.length >= 4;
    const validarRut = (rut) => rut && /^[0-9]+-[0-9kK]{1}$/.test(rut);
    const validarEmail = (email) => email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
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
    if (!validarRut(rut)) {
        errorRut.classList.add('visible');
        isValid = false;
    }
    if (!validarEmail(email)) {
        errorEmail.classList.add('visible');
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
        console.log("Registro válido, enviando formulario con datos:", evitarInyeccion(nombre));
        document.getElementById("nombre-input").value = evitarInyeccion(nombre);
        document.getElementById("apellido-input").value = evitarInyeccion(apellido);
        document.getElementById("rut-input").value = evitarInyeccion(rut);
        document.getElementById("email-input").value = evitarInyeccion(email);
        document.getElementById("contacto-input").value = evitarInyeccion(contacto);
        document.getElementById("comuna-input").value = evitarInyeccion(comuna);
        document.getElementById("tipo-input").value = evitarInyeccion(tipo);
        document.getElementById("registro-form").submit();
    }

    return isValid;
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
        document.getElementById("total-actividades").textContent = "0";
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
        document.getElementById("error-login").classList.add('visible');
    }
    
}

async function agregarActividad() {
    
    
    let rut = document.getElementById("rut-miembro-input").value;
    let nombre = document.getElementById("nombre-input").value;
    let tipo = document.getElementById("tipo-input").value;
    let dias = Array.from(document.querySelectorAll('input[name="dias"]:checked')).map(d => d.value);
    let horaInicio = document.getElementById("hora-inicio-input").value;
    let horaFin = document.getElementById("hora-fin-input").value;
    let archivo = document.getElementById("archivo-input").files;
    let url = document.getElementById("url-input").value;
    console.log("Agregando actividad con datos:", { rut, nombre, tipo, dias, horaInicio, horaFin, archivo, url });
    
    const validarRut = (rut) => rut && /^[0-9]+-[0-9kK]{1}$/.test(rut);
    const validarNombre = (nombre) => nombre && nombre.length >= 3;
    const validarTipo = (tipo) => tipo && tipo !== "seleccione";
    const validarDias = (dias) => dias && dias.length > 0;
    const validarHoras = (horaInicio, horaFin) => horaInicio && horaFin && horaInicio < horaFin;
    const validarArchivo = (archivo) => {
        if (archivo && archivo.length > 0) {
            for (let i = 0; i < archivo.length; i++) {
                if (!(archivo[i].type.startsWith("image/") || archivo[i].type.startsWith("video/")) || archivo[i].size > 500 * 1024 * 1024 || archivo[i].name.endsWith(".exe") || archivo[i].name.endsWith(".js") || archivo[i].name.endsWith(".sh")) {
                    return false;
                }
            }
            return true;
        }
        return false;
    };
    const validarURL = (url) => url && /^https?:\/\/[^\s$.?#].[^\s]*$/.test(url);
    let isValid = true;
    
    if (!validarRut(rut)) {
        document.getElementById("error-rut-miembro").classList.add('visible');
        isValid = false;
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
    const miembro = await fetch(`/get/usuario/${rut}`).then(res => res.json());
    if (JSON.stringify(miembro) === JSON.stringify({})) {
        document.getElementById("error-rut-miembro").classList.add('visible');
        isValid = false;
    }

    const actividades = await fetch("/get/actividades").then(res => res.json()).then(data => data.filter(act => act.miembro_id === miembro.id));

    for (let act of actividades) {
        if (act.dias === dias && act.horaInicio === horaInicio) {
            document.getElementById("error-horario").classList.add('visible');
            isValid = false;
            break;
        }
    }

    if (!isValid) {
        return false;
    }
    const nuevaActividad = { rut: evitarInyeccion(rut), nombre: evitarInyeccion(nombre), tipo: evitarInyeccion(tipo), dias, horaInicio, horaFin, archivo: archivo, url: evitarInyeccion(url) };
    document.getElementById("rut-miembro-input").value = evitarInyeccion(rut);
    document.getElementById("nombre-input").value = evitarInyeccion(nombre);
    document.getElementById("tipo-input").value = evitarInyeccion(tipo);
    document.getElementById("hora-inicio-input").value = evitarInyeccion(horaInicio);
    document.getElementById("hora-fin-input").value = evitarInyeccion(horaFin);
    document.getElementById("url-input").value = evitarInyeccion(url);
    document.getElementById("form-actividad").submit();

    return true;
   
}

const chartContainer = document.getElementById("grafico-actividades");

async function getActividadesJson() {
    const respuesta = await fetch("/get/actividades");
    const data = await respuesta.json();
    return data;
}

async function getUsuariosJson() {
    try {
        const respuesta = await fetch("/get/usuarios");
        const data = await respuesta.json();
        return data;
    } catch (error) {
        console.error("Error fetching usuarios:", error);
        throw error;
    }
}

async function getComunasJson() {
    try {
        const respuesta = await fetch("/get/comunas");
        const data = await respuesta.json();
        return data;
    } catch (error) {
        console.error("Error fetching comunas:", error);
        throw error;
    }
}

async function renderUsersChart() {
    try {
        const dataUsuarios = await getUsuariosJson();
        dataUsuarios.sort((a, b) => new Date(a.fecha_registro) - new Date(b.fecha_registro));

        const groupByYear = {}
        dataUsuarios.forEach(user => {
            const fecha = new Date(user.fecha_registro);
            const year = fecha.getFullYear();
            if (!groupByYear[year]) {
                groupByYear[year] = {};
                groupByYear[year][fecha] = 1;
            }else if (groupByYear[year][fecha]) {
                groupByYear[year][fecha] += 1;
            }else {
                groupByYear[year][fecha] = 1;
            }

        });

        const seriesData = Object.keys(groupByYear).map(year => {
            const data = Object.keys(groupByYear[year]).map(timestamp => [timestamp, parseInt(groupByYear[year][timestamp])]);
            return { name: year, data: data };
        });
    

        const chart = Highcharts.chart('container-miembros', {
            chart: {
                type: 'spline'
            },
            title: {
                text: 'Miembros registrados a travez de los días'
            },
            xAxis: {
                type: 'datetime',
                dateTimeLabelFormats: {
                    // don't display the year
                    month: '%e. %b',
                    year: '%b'
                },
                title: {
                    text: 'Días'
                }
            },
            yAxis: {
                title: {
                    text: 'Número de Miembros'
                },
                min: 0
            },
            tooltip: {
                headerFormat: '<b>{series.name}</b><br>',
                pointFormat: '{point.x:%e. %b}: {point.y:.2f} m'
            },
            plotOptions: {
                series: {
                    marker: {
                        symbol: 'circle',
                        fillColor: 'var(--highcharts-background-color, #ffffff)',
                        enabled: true,
                        radius: 2.5,
                        lineWidth: 1,
                        lineColor: null
                    }
                }
            },

            colors: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],

            series: seriesData
        }
        );
    } catch (error) {
        console.error("Error rendering chart:", error);
    }
}

async function renderActivitiesChart() {
    const actividades = await getActividadesJson();
    const Data = {};
    const totalActividades = actividades.length;
    actividades.forEach(act => {
        if (!Data[act.tipo]) {
            Data[act.tipo] = 1;
        } else {
            Data[act.tipo]++;
        }
    });

    const seriesData = Object.keys(Data).map(tipo => ({ name: tipo, y: Data[tipo]/totalActividades * 100 }));

    Highcharts.chart('container-actividades', {
        chart: {
            type: 'pie',
            zooming: {
                type: 'xy'
            },
            panning: {
                enabled: true,
                type: 'xy'
            },
            panKey: 'shift'
        },
        title: {
            text: 'Actividades por tipo'
        },
        tooltip: {
            valueSuffix: '%'
        },
        subtitle: {
            text:
            'Source:<a href="https://www.mdpi.com/2072-6643/11/3/684/htm" target="_default">MDPI</a>'
        },
        plotOptions: {
            pie: {
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: [{
                    enabled: true,
                    distance: 20
                }, {
                    enabled: true,
                    distance: -40,
                    format: '{point.percentage:.1f}%',
                    style: {
                        fontSize: '1.2em',
                        textOutline: 'none',
                        opacity: 0.7
                    },
                    filter: {
                        operator: '>',
                        property: 'percentage',
                        value: 10
                    }
                }]
            }
        },
        colors: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
        series: [{
            name: 'Tipos de Actividades',
            data: seriesData
        }]
    });
}

async function renderComunasCharts() {
    const actividades = await getActividadesJson();
    const usuarios = await getUsuariosJson();
    const comunas = await getComunasJson();
    const Data = {};

    actividades.forEach(act => {
        const comuna_id = usuarios.find(u => u.id === act.miembro_id)?.comuna;
        const comuna = comunas.find(c => c.id === comuna_id)?.nombre;
        if (!Data[comuna]) {
            Data[comuna] = 1;
        } else {
            Data[comuna]++;
        }
    }); 

    const seriesData = Object.keys(Data).map(comuna => ([ comuna, Data[comuna] ]));

    Highcharts.chart('container-comunas', {
    chart: {
        type: 'column'
    },
    title: {
        text: 'Actividades por comuna'
    },
    xAxis: {
        type: 'category',
        labels: {
            autoRotation: [-45, -90],
            style: {
                fontSize: '13px',
                fontFamily: 'Verdana, sans-serif'
            }
        },
        title: {
            text: 'Comunas'
        }
    },
    yAxis: {
        min: 0,
        title: {
            text: 'Actividades'
        }
    },
    legend: {
        enabled: false
    },
    tooltip: {
        pointFormat: 'Cantidad: <b>{point.y:.1f}</b>'
    },
    series: [{
        name: 'Actividades',
        color: '#7cb5ec',
        colorByPoint: true,
        groupPadding: 0,
        data: seriesData,
        dataLabels: {
            enabled: true,
            rotation: -90,
            color: '#FFFFFF',
            inside: true,
            verticalAlign: 'top',
            format: '{point.y:.1f}', // one decimal
            y: 10, // 10 pixels down from the top
            style: {
                fontSize: '13px',
                fontFamily: 'Verdana, sans-serif'
            }
        }
    }],
    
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

async function crearComentario(actividadId) {
    let texto = document.getElementById("comentario-texto").value;
    let nombre = document.getElementById("comentario-nombre").value;
    const validarTexto =(Texto) => texto && texto.length >= 5;
    const validarNombre = (nombre) => nombre && nombre.length >= 3 && nombre.length <= 80;
    

    const errorComentario = document.getElementById("error-comentario");
    const errorNombre = document.getElementById("error-nombre");

    errorComentario.classList.remove('visible');
    errorNombre.classList.remove('visible');

    let isValid = true;
    if (!validarTexto(texto)) {
        errorComentario.classList.add('visible');
        isValid = false;
    }
    if (!validarNombre(nombre)) {
        errorNombre.classList.add('visible');
        isValid = false;
    }
    

    if (!isValid) {
        return false;
    }
    nombre = evitarInyeccion(nombre);
    texto = evitarInyeccion(texto);
    await fetch("/comentarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ actividadId, texto, nombre })
    });

    window.location.reload();
    return true;

}

async function getComentarios(actividadId) {
    try {
        const respuesta = await fetch(`/get/comentarios/${actividadId}`);
        const comentarios = await respuesta.json();
        return comentarios;
    } catch (error) {
        console.error("Error al obtener comentarios:", error);
    }

}

async function mostrarActividad(dias, horaInicio) {
    let dataActividades = JSON.parse(document.getElementById("data-actividades").getAttribute("data-actividades"));
    const actividad = dataActividades.find(act => act.dias === dias && act.horaInicio === horaInicio);
    if (actividad) {

        let linea = document.getElementById(`actividad-${actividad.id}`);
        if (linea.querySelector(".actividad-detalles")) {
            linea.removeChild(linea.querySelector(".actividad-detalles"));
            return;
        }
        let formularioComentario = 
        "<div class='formulario'>\
        <form>\
        <div id='formulario-comentario' class='grupo-input'>\n\
        <div id='nombre'>\
        <label>Nombre</label>\n\
        <span class='error' id='error-nombre'>El nombre es obligatorio y debe tener entre 3 y 80 caracteres.</span>\n\
        <input type='text' id='comentario-nombre' placeholder='Tu nombre' />\n\
        </div>\n\
        <div id='comentario'>\n\
        <label>Comentario</label>\n\
        <span class='error' id='error-comentario'>El comentario es obligatorio y debe tener al menos 5 caracteres.</span>\n\
        <textarea id='comentario-texto' placeholder='Tu comentario' cols='50' rows='4'></textarea>\n\
        </div>\n";
        formularioComentario = formularioComentario +`<button type='button' onclick='crearComentario(${actividad.id})'>Enviar</button>\n</form>\n</div>`;
        const comentarios = await getComentarios(actividad.id);
        if (!comentarios || comentarios.length === 0) {
            linea.innerHTML += `<div class="actividad-detalles"><p><strong>Nombre:</strong> ${actividad.nombre}</p><p><strong>Tipo:</strong> ${actividad.tipo}</p><p><strong>Días:</strong> ${actividad.dias}</p><p><strong>Horario:</strong> ${actividad.horaInicio}</p><p><strong>Duración:</strong> ${actividad.duracion}</p><p><strong>URL:</strong> <a href="${actividad.url}" target="_blank">${actividad.url}</a></p><p><strong>Descripción:</strong> ${actividad.descripcion}</p><p><strong>Fotos:</strong></p><ul>` + actividad.fotos.map(foto => `<li><img src="/static/uploads/${foto.ruta_archivo}" alt="${foto.nombre_archivo}" style="max-width: 100px; max-height: 100px;" /></li>`).join('') + `</ul>${formularioComentario}<p>No hay comentarios aún.</p></div>`;
            return;
        }
        const comentariosHTML = comentarios.map(c => `<div class="comentario"><p><strong>${c.nombre}:</strong> ${c.texto}</p><p><em>${new Date(c.fecha).toLocaleString()}</em></p></div>`).join('');
        linea.innerHTML += `<div class="actividad-detalles"><p><strong>Nombre:</strong> ${actividad.nombre}</p><p><strong>Tipo:</strong> ${actividad.tipo}</p><p><strong>Días:</strong> ${actividad.dias}</p><p><strong>Horario:</strong> ${actividad.horaInicio}</p><p><strong>Duración:</strong> ${actividad.duracion}</p><p><strong>URL:</strong> <a href="${actividad.url}" target="_blank">${actividad.url}</a></p><p><strong>Descripción:</strong> ${actividad.descripcion}</p><p><strong>Fotos:</strong></p><ul>` + actividad.fotos.map(foto => `<li><img src="/static/uploads/${foto.ruta_archivo}" alt="${foto.nombre_archivo}" style="max-width: 100px; max-height: 100px;" /></li>`).join('') + `</ul>${formularioComentario} ${comentariosHTML}</div>`;

    }
}



for (let error of document.getElementsByClassName("error")) {
    error.classList.remove('visible');
}

if (document.title === "Mas Info") {
    getActividades();
    for (let actividad of document.getElementsByClassName("actividad-item")) {
        actividad.addEventListener("click", () => {
            const dias = actividad.querySelector(".dias").textContent;
            const horaInicio = actividad.querySelector(".hora-inicio").textContent;
            mostrarActividad(dias, horaInicio);
        });
    }
} else if (document.title === "Gráfico de Actividades") {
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
} else if (document.title === "Registrar Miembro") {
    const select = document.getElementById("comuna-input");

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
} else if (document.title === "Registro de Actividades") {
    document.getElementById("form-actividad")
        .addEventListener("submit", async (e) => {
            e.preventDefault();

            const ok = await agregarActividad();

            if (ok) {
                e.target.submit();
            }
        });
}

window.validarRegistroForm = validarRegistroForm;
window.agregarActividad = agregarActividad;
window.cambiarPagina = cambiarPagina;
window.filtrarIntegrantes = filtrarIntegrantes;
window.eliminarActividad = eliminarActividad;
window.getActividades = getActividades;
window.mostrarActividad = mostrarActividad;
window.renderActivitiesChart = renderActivitiesChart;
window.renderUsersChart = renderUsersChart;
window.renderComunasCharts = renderComunasCharts;
window.getComentarios = getComentarios;
window.crearComentario = crearComentario;
