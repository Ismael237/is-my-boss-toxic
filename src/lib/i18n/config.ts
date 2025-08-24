import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Limit i18next to UI strings; quiz content is in /public/data
export const supportedLocales = ['en', 'fr', 'es', 'de'] as const;
export type SupportedLocale = typeof supportedLocales[number];

const resources = {
  en: { common: { appName: "Is My Boss Toxic?", start: "Start", next: "Next", previous: "Previous", submit: "See result", continue: "Continue", resumeQuiz: "Resume your quiz?", resume: "Resume", restart: "Restart", alertFallback: "Content unavailable in your language. Switched to English.", theme: "Theme", light: "Light", dark: "Dark", system: "System" } },
  fr: { common: { appName: "Mon Boss est-il Toxique?", start: "Commencer", next: "Suivant", previous: "Précédent", submit: "Voir le résultat", continue: "Continuer", resumeQuiz: "Reprendre votre quiz ?", resume: "Reprendre", restart: "Recommencer", alertFallback: "Contenu indisponible dans votre langue. Passage à l'anglais.", theme: "Thème", light: "Clair", dark: "Sombre", system: "Système" } },
  es: { common: { appName: "¿Mi jefe es tóxico?", start: "Comenzar", next: "Siguiente", previous: "Anterior", submit: "Ver resultado", continue: "Continuar", resumeQuiz: "¿Reanudar tu quiz?", resume: "Reanudar", restart: "Reiniciar", alertFallback: "Contenido no disponible en tu idioma. Cambiado a inglés.", theme: "Tema", light: "Claro", dark: "Oscuro", system: "Sistema" } },
  de: { common: { appName: "Ist mein Chef toxisch?", start: "Start", next: "Weiter", previous: "Zurück", submit: "Ergebnis anzeigen", continue: "Fortsetzen", resumeQuiz: "Quiz fortsetzen?", resume: "Fortsetzen", restart: "Neu starten", alertFallback: "Inhalt nicht verfügbar. Wechsel zu Englisch.", theme: "Thema", light: "Hell", dark: "Dunkel", system: "System" } },
};

export function initI18n() {
  if (!i18n.isInitialized) {
    i18n
      .use(LanguageDetector)
      .use(initReactI18next)
      .init({
        resources,
        fallbackLng: 'en',
        supportedLngs: Array.from(supportedLocales),
        defaultNS: 'common',
        ns: ['common'],
        interpolation: { escapeValue: false },
        detection: {
          order: ['path', 'querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
          caches: ['cookie', 'localStorage'],
        },
      });
  }
  return i18n;
}
