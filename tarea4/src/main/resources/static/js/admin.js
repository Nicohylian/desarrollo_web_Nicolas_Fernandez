
async function eliminarFoto(fotoId) {
    const fotoElement = document.getElementById(`foto-${fotoId}`);
    if (fotoElement.querySelector('[name="eliminada"]').textContent.includes('Si')) {
        return; // La foto ya ha sido eliminada, no hacer nada
    }
    const formData = document.createElement('form');
    formData.innerHTML = `<input type="text" name="motivo" value="" required placeholder="Ingrese el motivo de eliminación"><button type="submit">Confirmar</button>`;
    formData.addEventListener('submit', (e) => {
        e.preventDefault();
        enviarMotivo(fotoId);
    });
    fotoElement.appendChild(formData);
}

async function enviarMotivo(fotoId) {
    const motivo = document.querySelector(`#foto-${fotoId} input[name="motivo"]`).value;
    const validarMotivo = (motivo) => {
        if (!motivo || motivo.trim() === '') {
            return false;
        } else if (motivo.length < 5 || motivo.length > 200) {
            return false;
        } else {
            return true;
        }
    };
    if (validarMotivo(motivo)) {
        await fetch(`/admin-fotos/${fotoId}/eliminar`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                motivo: motivo
            })
        });
        const fotoElement = document.getElementById(`foto-${fotoId}`);
        fotoElement.querySelector('[name="eliminada"]').textContent = 'eliminada: Si';
    }
}



document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".eliminar-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            eliminarFoto(btn.dataset.id);
        });
    });
});