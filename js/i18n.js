document.addEventListener('alpine:init', () => {

    Alpine.store('i18n', {
        lang: 'en',
        translations: {},

        init: async function () { 
            await this.loadLanguage(this.lang);
        },

        loadLanguage: async function (lang) {
            const response = await fetch(`locales/${lang}.json`);
            if (response.ok) {
                const data = await response.json();
                this.translations = { ...this.translations, ...data };
            }
        },

        current: function (lang) {
            return lang == this.lang;
        },

        t: function (key) {
            return this.translations[key] || (this.translations['en'] && this.translations['en'][key]) || key;
        }
    });
});