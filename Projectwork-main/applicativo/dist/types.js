/**
 * Definizioni dei tipi per l'applicativo di iscrizione corsi
 * Tema 27: Sistema iscrizione piattaforma e-learning
 */
/**
 * Enumerazione per le fasi dell'applicazione
 */
export var AppPhase;
(function (AppPhase) {
    AppPhase["FORM_INPUT"] = "FORM_INPUT";
    AppPhase["PROCESSING"] = "PROCESSING";
    AppPhase["RESULT"] = "RESULT";
})(AppPhase || (AppPhase = {}));
/**
 * Lista dei corsi disponibili sulla piattaforma
 */
export const AVAILABLE_COURSES = [
    // CORSI BASE
    {
        id: "intro-computer",
        name: "Introduzione al Computer",
        description: "Fondamenti di informatica, sistema operativo Windows, uso del mouse e della tastiera.",
        level: "base",
        minAge: 14,
        totalModules: 8,
        maxModulesSelectable: 8,
        price: 99
    },
    {
        id: "office-essentials",
        name: "Office Essentials",
        description: "Word, Excel e PowerPoint livello base. Crea documenti professionali.",
        level: "base",
        minAge: 16,
        totalModules: 12,
        maxModulesSelectable: 12,
        price: 149
    },
    {
        id: "internet-basics",
        name: "Fondamenti di Internet",
        description: "Navigazione sicura, email, ricerche avanzate, cloud storage e privacy.",
        level: "base",
        minAge: 14,
        totalModules: 6,
        maxModulesSelectable: 6,
        price: 79
    },
    {
        id: "digital-marketing",
        name: "Digital Marketing",
        description: "SEO, SEM, social media marketing, email marketing e analytics.",
        level: "base",
        minAge: 16,
        totalModules: 16,
        maxModulesSelectable: 10,
        price: 199
    },
    // CORSI AVANZATI
    {
        id: "python-programming",
        name: "Programmazione Python",
        description: "Programmazione completa con Python: variabili, loop, funzioni, OOP, librerie.",
        level: "avanzato",
        minAge: 18,
        totalModules: 24,
        maxModulesSelectable: 20,
        price: 299
    },
    {
        id: "web-fullstack",
        name: "Web Development Full Stack",
        description: "HTML, CSS, JavaScript, TypeScript, Node.js e database.",
        level: "avanzato",
        minAge: 18,
        totalModules: 32,
        maxModulesSelectable: 25,
        price: 399
    },
    {
        id: "data-science",
        name: "Data Science & AI",
        description: "Analisi dati, machine learning, deep learning con Python.",
        level: "avanzato",
        minAge: 20,
        totalModules: 40,
        maxModulesSelectable: 30,
        price: 499
    },
    {
        id: "graphic-design",
        name: "Graphic Design",
        description: "Photoshop, Illustrator, teoria del colore, tipografia, branding.",
        level: "avanzato",
        minAge: 16,
        totalModules: 20,
        maxModulesSelectable: 15,
        price: 249
    },
    {
        id: "project-management",
        name: "Project Management",
        description: "Metodologie Agile, Scrum, gestione team, pianificazione progetti.",
        level: "avanzato",
        minAge: 18,
        totalModules: 16,
        maxModulesSelectable: 12,
        price: 279
    }
];
/**
 * Costanti per la validazione
 */
export const VALIDATION_RULES = {
    /** Età minima assoluta */
    MIN_AGE: 14,
    /** Età massima consentita */
    MAX_AGE: 100,
    /** Numero minimo di moduli selezionabili */
    MIN_MODULES: 1
};
