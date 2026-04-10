const params = new URLSearchParams(window.location.search);
const filmId = params.get('id');

document.addEventListener('DOMContentLoaded', () => {
    if (!filmId) {
        showAlert('Ingen film-ID oppgitt. Går tilbake...', 'danger');
        setTimeout(() => window.location.href = 'manage.html', 1500);
        return;
    }

    loadSjangre().then(() => loadFilm());

    document.getElementById('edit-film-form').addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = {
            Tittel: document.getElementById('tittel').value.trim(),
            Spilletid: parseInt(document.getElementById('spilletid').value),
            Produksjonsar: parseInt(document.getElementById('produksjonsar').value),
            Regissor: document.getElementById('regissor').value.trim(),
            SjangerId: parseInt(document.getElementById('sjanger').value)
        };

        try {
            const response = await fetch(`/api/filmer/${filmId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || 'Noe gikk galt');
            }

            showAlert(`"${data.Tittel}" ble oppdatert!`, 'success');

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
        showAlert('Kunne ikke hente sjangre.', 'danger');
    }
}

async function loadFilm() {
    try {
        const response = await fetch(`/api/filmer/${filmId}`);

        if (!response.ok) throw new Error('Film ikke funnet');

        const film = await response.json();

        document.getElementById('tittel').value = film.Tittel;
        document.getElementById('spilletid').value = film.Spilletid;
        document.getElementById('produksjonsar').value = film.Produksjonsar;
        document.getElementById('regissor').value = film.Regissor;
        document.getElementById('sjanger').value = film.SjangerId;

    } catch (err) {
        showAlert('Kunne ikke hente filmdata: ' + err.message, 'danger');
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
