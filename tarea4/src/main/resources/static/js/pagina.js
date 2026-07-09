
function recargarPagina() {
    const page = document.getElementById("pagina-actual").textContent.split(" ")[0];
    window.location.href = `/admin-fotos/?page=${page}`;
}

const cambiarPagina = (incremento) => {
    const page = document.getElementById("pagina-actual");

    let newPage = parseInt(page.textContent.split(" ")[0]) + incremento;
    if (newPage < 1) newPage = 1;
    
    document.getElementById("pagina-actual").textContent = newPage;
    recargarPagina();
}