document.addEventListener("DOMContentLoaded", () => {
    fetch('nav.html') // Asegúrate que nav.html esté en la misma carpeta que index.html
        .then(response => {
            if (!response.ok) throw new Error("No se pudo cargar el nav");
            return response.text();
        })
        .then(data => {
            const placeholder = document.getElementById('nav-placeholder');
            if (placeholder) {
                placeholder.innerHTML = data;
            } else {
                console.error("No se encontró el elemento #nav-placeholder");
            }
        })
        .catch(error => console.error("Error al cargar el nav:", error));
});