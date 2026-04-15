var baseData = [{
    nombre: "Nicolas",
    apellido: "Fernandez",
    usuario: "nicolas.fernandez.1",
    contraseña: "admin1234",
    rut: "21072420-6",
    email: "nicolas.fernandez.1@ug.uchile.cl",
    tipo: "estudiante",
    contacto: "+56993526006",
    actividades: [
        {nombre: "gimnacio", tipo: "deportiva", dias: ["Miércoles"], horaInicio: "12:00", horaFin: "13:00", archivo: "gimnacio.jpg", enlace: "https://ingenieria.uchile.cl/campus-beauchef/lugares-de-interes/instalaciones-deportivas"},
    ]
}, {nombre: "Jose", 
    apellido: "Hugot",
    usuario: "jose.hugot",
    contraseña: "admin1234",
    rut: "21241313-6",
    email: "",
    tipo: "funcionario",
    contacto: "+56911111111",
    actividades: [
        {nombre: "baile", tipo: "artistica", dias: ["martes", "jueves"], horaInicio: "14:30", horaFin: "16:00", archivo: "baile.jpg", enlace: "https://ingenieria.uchile.cl/campus-beauchef/lugares-de-interes/instalaciones-deportivas"},
    ]
}, {nombre: "Agustin", 
    apellido: "Aguillon",
    usuario: "agustin.Aguillon",
    contraseña: "admin1234",
    rut: "25082336-6",
    email: "",
    tipo: "estudiante",
    contacto: "+56922222222",
    actividades: [
        {nombre: "pintura", tipo: "artistica", dias: ["lunes", "miercoles"], horaInicio: "10:00", horaFin: "12:00", archivo: "pintura.jpg", enlace: "https://ingenieria.uchile.cl/campus-beauchef/lugares-de-interes/instalaciones-deportivas"},
    ]
}];

var currentUser = baseData.find(u => u.usuario === "nicolas.fernandez.1");

const validarForm = () => {
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let usuario = document.getElementById("usuario").value;
    let rut = document.getElementById("rut").value;
    let email = document.getElementById("email").value;
    let contraseña = document.getElementById("contrasenna").value;
    let contacto = document.getElementById("contacto").value;
    let tipo = document.getElementById("tipo").value;

    const errorNombre = document.getElementById("error-nombre");
    const errorApellido = document.getElementById("error-apellido");
    const errorUsuario = document.getElementById("error-usuario");
    const errorRut = document.getElementById("error-rut");
    const errorEmail = document.getElementById("error-email");
    const errorContraseña = document.getElementById("error-contrasenna");
    const errorContacto = document.getElementById("error-contacto");
    const errorTipo = document.getElementById("error-tipo");

    const validarNombre = (nombre) => nombre && nombre.length >= 4;
    const validarApellido = (apellido) => apellido && apellido.length >= 4;
    const validarUsuario = (usuario) => usuario && usuario.length >= 5;
    const validarRut = (rut) => rut && /^[0-9]+-[0-9kK]{1}$/.test(rut);
    const validarEmail = (email) => email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validarContraseña = (contraseña) => contraseña && contraseña.length >= 8 && /[A-Za-z]/.test(contraseña) && /\d/.test(contraseña);
    const validarContacto = (contacto) => contacto && /^\+569\d{8}$/.test(contacto);
    const validarTipo = (tipo) => tipo && tipo !== "seleccione";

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
    if (isValid) {
        baseData.push({
            nombre,
            apellido,
            usuario,
            rut,
            email,
            contraseña,
            contacto,
            tipo,
            actividades: []
        });

        
    }
}

let currentPage = 1;
let listaActual = [];

const validarLogin = () => {
    document.getElementById("error-login").classList.remove('visible');
    let usuario = document.getElementById("usuarioLogin").value;
    let contraseña = document.getElementById("contrasenna").value;
    const errorLogin = document.getElementById("error-login");
    const user = baseData.find(u => u.usuario === usuario && u.contraseña === contraseña);
    if (user) {
        alert("Login exitoso");
        currentUser = user;
        errorLogin.classList.remove('visible');
        console.log("Usuario logueado:", currentUser);
        window.location.href = "actividades.html";
        
    } else {
        errorLogin.classList.add('visible');
        console.log("Login fallido para usuario:", usuario);
        console.log("Contraseña ingresada:", contraseña);
        console.log("usuario:", usuario);
        console.log("Usuarios disponibles:", baseData.map(u => u.usuario));
    }
}

const getActividades = () => {
    if (currentUser) {
        document.getElementById("total-actividades").textContent = currentUser.actividades.length;
        let listado = document.getElementById("lista-actividades");
        listado.innerHTML = "";
        currentUser.actividades.forEach(act => {
            listado.innerHTML += `<div class="actividad-item">\n<span class="tipo">${act.tipo.toUpperCase()}</span>\n<span class="nombre">${act.nombre}</span>\n<span> — ${act.dias.join(", ")} ${act.horaInicio} - ${act.horaFin}</span>\n</div><button class="eliminar" onclick="eliminarActividad('${act.nombre}')">Eliminar</button>`;
        });
    } else {
        alert("No se ha iniciado sesión");
    }
}

const eliminarActividad = (nombre) => {
    if (currentUser) {
        currentUser.actividades = currentUser.actividades.filter(act => act.nombre !== nombre);
        getActividades();
    } else {
        alert("No se ha iniciado sesión");
    }
}

const agregarActividad = () => {
    if (currentUser) {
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
        for (let act of currentUser.actividades) {
            if (act.dias.some(d => dias.includes(d)) && ((horaInicio >= act.horaInicio && horaInicio < act.horaFin) || (horaFin > act.horaInicio && horaFin <= act.horaFin))) {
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
        currentUser.actividades.push(nuevaActividad);
        getActividades();
    } else {
        alert("No se ha iniciado sesión");
    }
}

const chartContainer = document.getElementById("grafico-actividades");

const renderChart = () => {

    const data = {}
    for (let user of baseData) {
        console.log("Usuario:", user.usuario);
        console.log("Actividades:", user.actividades);

        const actividades = user.actividades;

        for (let act of actividades) {
            console.log("Actividad:", act); 
            if (!data[act.tipo]) {
                data[act.tipo] = 0;
            }
            data[act.tipo] += 1;
        }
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
    let lista = baseData.map(u => ({usuario: u.usuario, tipo: u.tipo, contacto: u.contacto, nombre: u.nombre, apellido: u.apellido, rut: u.rut, email: u.email}));

    const filtroTipo = document.getElementById("filtro").value;
    const filtroOrden = document.getElementById("orden").value;
    console.log("lista:", lista);
    if (filtroTipo !== "") {
        lista = lista.filter(u => u.tipo === filtroTipo);
    }
    console.log("lista:", lista);

    if (filtroOrden !== "") {
        if (filtroOrden === "nombre-asc") {
            lista.sort((a, b) => a.nombre.localeCompare(b.nombre));
        } else if (filtroOrden === "nombre-desc") {
            lista.sort((a, b) => b.nombre.localeCompare(a.nombre));
        } else if (filtroOrden === "contacto") {
            lista.sort((a, b) => a.contacto.localeCompare(b.contacto));
        } else if (filtroOrden === "rut") {
            lista.sort((a, b) => parseInt(a.rut.split("-")[0]) - parseInt(b.rut.split("-")[0]));
        }
    }
    console.log("Lista filtrada y ordenada:", lista);
    listaActual = lista;
    lista = lista.slice((currentPage - 1) * 5, currentPage * 5);
    document.getElementById("lista-integrantes").innerHTML = "<div class='integrante-header'><span class='nombre'>Nombre Apellido </span><span class='tipo'> Funcion</span><span class='contacto'> Contacto</span><span class='email'> Email</span></div>";
    lista.map(u => {
        const contenedor = document.createElement("div");
        contenedor.classList.add("integrante-item");
        contenedor.innerHTML = `<span class="nombre">${u.nombre} ${u.apellido} </span><span class="tipo">${u.tipo} </span><span class="contacto">${u.contacto}</span> <span class="email">${u.email}</span>`;
        document.getElementById("lista-integrantes").appendChild(contenedor);
    });
}

const cambiarPagina = (incremento) => {
    const totalPaginas = Math.ceil(listaActual.length / 5);
    currentPage += incremento;
    if (currentPage < 1) {
        currentPage = 1;
    } else if (currentPage > totalPaginas) {
        currentPage = totalPaginas;
    }
    document.getElementById("pagina-actual").textContent = "Página " + currentPage;
    document.getElementById("lista-integrantes").innerHTML = "";
    let lista = listaActual.slice((currentPage - 1) * 5, currentPage * 5);
    lista.map(u => {
        const contenedor = document.createElement("div");
        contenedor.classList.add("integrante-item");
        contenedor.innerHTML = `<span class="nombre">${u.nombre} ${u.apellido} </span><span class="tipo">${u.tipo} </span><span class="contacto">${u.contacto}</span> <span class="email">${u.email}</span>`;
        document.getElementById("lista-integrantes").appendChild(contenedor);
    });
}


for (let error of document.getElementsByClassName("error")) {
    error.classList.remove('visible');
}

if (document.title === "Mis Actividades") {
    getActividades();
} else if (document.title === "Gráfico de Actividades") {
    renderChart();
    const totalUsuarios = baseData.length;
    const totalAlumnos = baseData.filter(u => u.tipo === "estudiante").length;
    const totalProfesores = baseData.filter(u => u.tipo === "profesor").length;
    const totalFuncionarios = baseData.filter(u => u.tipo === "funcionario").length;
    document.getElementById("total-usuarios").textContent = totalUsuarios;
    document.getElementById("total-alumnos").textContent = totalAlumnos;
    document.getElementById("total-profesores").textContent = totalProfesores;
    document.getElementById("total-funcionarios").textContent = totalFuncionarios;
} else if (document.title === "Integrantes") {
    document.getElementById("pagina-actual").textContent = "Página " + currentPage;
    filtrarIntegrantes();
}
