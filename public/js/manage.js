let filmToDelete = null;

document.addEventListener('DOMContentLoaded', () => {
    loadFilmer();

    document.getElementById('confirm-delete-btn').addEventListener('click', async () => {
        if (!filmToDelete) return;

        try {
            const response = await fetch(`/api/filmer/${filmToDelete}`, { method: 'DELETE' });

            if (!response.ok) throw new Error('Kunne ikke slette filmen');

            bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
            showAlert('Film slettet!', 'success');
            filmToDelete = null;
            loadFilmer();
        } catch (err) {
            showAlert('Feil ved sletting: ' + err.message, 'danger');
        }
    });
});

async function loadFilmer() {
    const tbody = document.getElementById('film-table-body');

    try {
        const response = await fetch('/api/filmer');
        const filmer = await response.json();

        if (filmer.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center py-5">
                        <i class="fas fa-film fa-3x text-muted mb-3 d-block"></i>
                        <p class="text-muted mb-2">Ingen filmer i databasen ennå</p>
                        <a href="add.html" class="btn btn-sm btn-add-film">
                            <i class="fas fa-plus me-1"></i>Legg til din første film
                        </a>
                    </td>
                </tr>`;
            document.getElementById('film-count').textContent = '';
            return;
        }

        tbody.innerHTML = filmer.map(film => `
            <tr>
                <td><strong>${escapeHtml(film.Tittel)}</strong></td>
                <td>${film.Spilletid} min</td>
                <td>${film.Produksjonsar}</td>
                <td>${escapeHtml(film.Regissor)}</td>
                <td><span class="badge badge-sjanger">${escapeHtml(film.SjangerNavn)}</span></td>
                <td class="text-center">
                    <a href="edit.html?id=${film.FilmId}" class="btn btn-sm btn-warning me-1" title="Rediger">
                        <i class="fas fa-edit"></i>
                    </a>
                    <button class="btn btn-sm btn-danger" onclick="confirmDelete(${film.FilmId}, '${escapeHtml(film.Tittel)}')" title="Slett">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        document.getElementById('film-count').textContent = `Viser ${filmer.length} film${filmer.length !== 1 ? 'er' : ''}`;

    } catch (err) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4 text-danger">
                    <i class="fas fa-exclamation-circle fa-2x mb-2 d-block"></i>
                    Kunne ikke hente filmer. Sjekk at serveren kjører.
                </td>
            </tr>`;
    }
}

function confirmDelete(id, title) {
    filmToDelete = id;
    document.getElementById('delete-film-title').textContent = title;
    new bootstrap.Modal(document.getElementById('deleteModal')).show();
}

function showAlert(message, type) {
    const container = document.getElementById('alert-container');
    container.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;

    setTimeout(() => {
        const alert = container.querySelector('.alert');
        if (alert) alert.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
