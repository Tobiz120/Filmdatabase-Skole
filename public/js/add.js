document.addEventListener('DOMContentLoaded', () => {
    loadSjangre();

    document.getElementById('add-film-form').addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = {
            Tittel: document.getElementById('tittel').value.trim(),
            Spilletid: parseInt(document.getElementById('spilletid').value),
            Produksjonsar: parseInt(document.getElementById('produksjonsar').value),
            Regissor: document.getElementById('regissor').value.trim(),
            SjangerId: parseInt(document.getElementById('sjanger').value)
        };

        try {
            const response = await fetch('/api/filmer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || 'Noe gikk galt');
            }

            showAlert(`"${data.Tittel}" ble lagt til!`, 'success');

            setTimeout(() => {
                window.location.href = 'manage.html';
            }, 1200);

        } catch (err) {
            showAlert('Feil: ' + err.message, 'danger');
        }
    });
});

async function loadSjangre() {
    try {
        const response = await fetch('/api/sjangre');
        const sjangre = await response.json();
        const select = document.getElementById('sjanger');

        sjangre.forEach(s => {
            const option = document.createElement('option');
            option.value = s.SjangerId;
            option.textContent = s.Navn;
            select.appendChild(option);
        });
    } catch (err) {
        showAlert('Kunne ikke hente sjangre. Sjekk at serveren kjører.', 'danger');
    }
}

function showAlert(message, type) {
    const container = document.getElementById('alert-container');
    container.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;

    if (type !== 'success') {
        setTimeout(() => {
            const alert = container.querySelector('.alert');
            if (alert) alert.classList.remove('show');
        }, 4000);
    }
}
