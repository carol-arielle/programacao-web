document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll('a[data-page]');
    const content = document.getElementById('content');

    links.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();

            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const page = link.getAttribute('data-page');

            fetch(page)
                .then(response => response.text())
                .then(data => {
                    content.innerHTML = data;
                })
                .catch(error => {
                    content.innerHTML = '<p>Erro ao carregar a página.</p>';
                    console.error(error);
                });
        });
    })
});