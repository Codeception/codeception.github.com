// Light / Dark / Auto colour scheme switch in the navbar
(function () {
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var icons = {light: 'bi-sun-fill', dark: 'bi-moon-stars-fill', auto: 'bi-circle-half'};

    function getPreference() {
        var theme = null;
        try {
            theme = localStorage.getItem('theme');
        } catch (e) {
        }
        return theme === 'light' || theme === 'dark' ? theme : 'auto';
    }

    function storePreference(preference) {
        try {
            if (preference === 'auto') {
                localStorage.removeItem('theme');
            } else {
                localStorage.setItem('theme', preference);
            }
        } catch (e) {
        }
    }

    function apply(preference) {
        var dark = preference === 'dark' || (preference === 'auto' && media.matches);
        document.documentElement.setAttribute('data-bs-theme', dark ? 'dark' : 'light');

        var icon = document.querySelector('.js-theme-icon');
        if (icon) {
            icon.className = 'bi js-theme-icon ' + icons[preference];
        }

        document.querySelectorAll('[data-theme-value]').forEach(function (button) {
            var active = button.getAttribute('data-theme-value') === preference;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    document.querySelectorAll('[data-theme-value]').forEach(function (button) {
        button.addEventListener('click', function () {
            var preference = button.getAttribute('data-theme-value');
            storePreference(preference);
            apply(preference);
        });
    });

    // Follow the operating system in auto mode and keep other open tabs in sync
    media.addEventListener('change', function () {
        if (getPreference() === 'auto') {
            apply('auto');
        }
    });
    window.addEventListener('storage', function (event) {
        if (event.key === 'theme' || event.key === null) {
            apply(getPreference());
        }
    });

    apply(getPreference());
})();
