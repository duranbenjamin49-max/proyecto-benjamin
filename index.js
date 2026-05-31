document.addEventListener('DOMContentLoaded', () => {
    // ---- CONFIGURACIÓN DEL TOGGLE MODO CLARO / OSCURO ----
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    // Mapeo de colores hexadecimales para la barra de direcciones móvil
    const themeColors = {
        light: '#ffffff',
        dark: '#0f172a'
    };

    // Función para aplicar el tema de forma integral
    function applyTheme(theme) {
        htmlElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
        
        // Actualiza el color meta para navegadores móviles
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', themeColors[theme]);
        }

        // Alterna el ícono del botón dinámicamente
        if (theme === 'dark') {
            themeIcon.className = 'bi bi-sun-fill';
        } else {
            themeIcon.className = 'bi bi-moon-fill';
        }
    }

    // Comprobar si existe tema preferido guardado; por defecto 'light'
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    applyTheme(savedTheme);

    // Escuchador de evento del botón toggle para alternar de forma funcional
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });


    // ---- VALIDACIÓN Y SIMULACIÓN DEL FORMULARIO DE CONTACTO ----
    const contactForm = document.getElementById('contactForm');
    const successAlert = document.getElementById('successAlert');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Detiene el envío real al servidor

        // Comprobación de validez con Bootstrap Clases nativas
        if (!contactForm.checkValidity()) {
            event.stopPropagation();
            contactForm.classList.add('was-validated');
        } else {
            // Si es válido, simula la lógica de envío exitoso
            contactForm.classList.remove('was-validated');
            successAlert.classList.remove('d-none'); // Muestra la alerta de éxito
            contactForm.reset(); // Reinicia todos los inputs del formulario

            // Ocultar automáticamente el banner de alerta después de 5 segundos
            setTimeout(() => {
                successAlert.classList.add('d-none');
            }, 5000);
        }
    }, false);
});