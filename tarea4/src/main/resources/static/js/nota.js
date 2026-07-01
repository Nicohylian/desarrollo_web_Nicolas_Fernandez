
const validarNota = (nota) => {
    const validarRango = (nota) => nota && (1 <= nota && nota <= 7)
    const validarTipo = (nota) => {
        let resto = nota%1;
        if (resto === 0){
            return true;
        } else {
            return false;
        }
    }

    let isValid = validarRango(nota) && validarTipo(nota);

    return isValid;
};

async function crearNota(actId) {
    let nota = document.getElementById("nota-input-" + actId).value;
    

    const errorNota = document.getElementById("error-nota-" + actId);


    
    errorNota.classList.remove('visible');

    let isValid = true;
    if (!validarNota(nota)) {
        errorNota.classList.add('visible');
        isValid = false;
    };
    
    

    if (!isValid) {
        return false;
    }

    await fetch(`${window.origin}/post-nota`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ actId, nota })
    });

    if (window.ultimaBusqueda && window.ultimaBusqueda.length >= 3) {
        const event = new Event("input");
        document.getElementById("buscador-input").dispatchEvent(event);
    }
    return true;

}