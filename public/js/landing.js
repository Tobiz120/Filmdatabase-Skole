let allFilmer = [];

document.addEventListener('DOMContentLoaded', () => {
    loadData();

    document.getElementById('sjanger-filter').addEventListener('change', filterFilmer);
    document.getElementById('search-input').addEventListener('input', filterFilmer);
});

async function loadData() {
    try {
        const [filmerRes, sjangreRes] = await Promise.all([
            fetch('/api/filmer'),
            fetch('/api/sjangre')
        ]);

        allFilmer = await filmerRes.json();
        const sjangre = await sjangreRes.json();

        const select = document.getElementById('sjanger-filter');
        sjangre.forEach(s => {
            const option = document.createElement('option');
            option.value = s.Navn;
            option.textContent = s.Navn;
            select.appendChild(option);
        });

        updateStats(allFilmer, sjangre);
        renderFilmer(allFilmer);
    } catch (err) {
        document.getElementById('film-grid').innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-exclamation-circle fa-3x text-danger mb-3"></i>
                <p class="text-muted">Kunne ikke hente filmer. Sjekk at serveren kjører.</p>
            </div>`;
    }
}

function updateStats(filmer, sjangre) {
    document.getElementById('stat-filmer').textContent = filmer.length;
    document.getElementById('stat-sjangre').textContent = sjangre.length;

    const uniqueDirectors = new Set(filmer.map(f => f.Regissor));
    document.getElementById('stat-regissorer').textContent = uniqueDirectors.size;
}

function filterFilmer() {
    const sjanger = document.getElementById('sjanger-filter').value;
    const search = document.getElementById('search-input').value.toLowerCase().trim();

    let filtered = allFilmer;

    if (sjanger !== 'all') {
        filtered = filtered.filter(f => f.SjangerNavn === sjanger);
    }

    if (search) {
        filtered = filtered.filter(f =>
            f.Tittel.toLowerCase().includes(search) ||
            f.Regissor.toLowerCase().includes(search)
        );
    }

    renderFilmer(filtered);
}

function renderFilmer(filmer) {
    const grid = document.getElementById('film-grid');

    if (filmer.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-3x text-muted mb-3"></i>
                <p class="text-muted">Ingen filmer funnet</p>
            </div>`;
        return;
    }

    grid.innerHTML = filmer.map(film => `
        <div class="col-lg-3 col-md-4 col-sm-6">
            <div class="film-card">
                <div class="film-card-header">
                    <span class="film-year">${film.Produksjonsar}</span>
                    <span class="film-badge">${escapeHtml(film.SjangerNavn)}</span>
                </div>
                <div class="film-card-body">
                    <h5 class="film-title">${escapeHtml(film.Tittel)}</h5>
                    <div class="film-meta">
                        <span><i class="fas fa-video me-1"></i>${escapeHtml(film.Regissor)}</span>
                        <span><i class="fas fa-clock me-1"></i>${film.Spilletid} min</span>
                    </div>
                </div>
                <div class="film-card-footer">
                    <a href="edit.html?id=${film.FilmId}" class="btn btn-sm btn-outline-light">
                        <i class="fas fa-edit me-1"></i>Rediger
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
