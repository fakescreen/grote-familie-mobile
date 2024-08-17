function i18n() {
    return {
        lang: 'en',
        translations: {},
        loadLanguage: async function (lang) {
            const response = await fetch(`locales/${lang}.json`);
            if (response.ok) {
                const data = await response.json();
                this.translations = { ...this.translations, ...data };
            }
        },
        t: function (key) {
            return this.translations[key] || this.translations['en'][key] || key;
        }
    }
}

document.addEventListener('alpine:init', () => {
    Alpine.store('i18n', i18n());
});