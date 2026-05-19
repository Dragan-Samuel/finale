/**
 * Modulo di validazione per l'applicativo di iscrizione corsi
 */
import { AVAILABLE_COURSES, VALIDATION_RULES } from "./types.js";
/**
 * Classe Validator
 */
export class Validator {
    errors = {};
    /**
     * Valida una richiesta di iscrizione
     */
    validateEnrollmentRequest(request) {
        this.errors = {};
        this.validateUserName(request.userName);
        this.validateAge(request.age);
        this.validateCourseId(request.courseId);
        const course = this.getCourseById(request.courseId);
        if (course) {
            this.validateAgeForCourse(request.age, course);
            this.validateSelectedModules(request.selectedModules, course);
        }
        const hasErrors = Object.keys(this.errors).length > 0;
        if (hasErrors) {
            return { isValid: false, errors: this.errors };
        }
        return { isValid: true, errors: null };
    }
    validateUserName(userName) {
        const trimmed = userName.trim();
        if (!trimmed) {
            this.errors.userName = "Il nome è obbligatorio";
            return;
        }
        if (trimmed.length < 2) {
            this.errors.userName = "Il nome deve contenere almeno 2 caratteri";
            return;
        }
        const nameRegex = /^[a-zA-Z\u00E0\u00E8\u00E9\u00EC\u00F2\u00F9\u00C0\u00C8\u00C9\u00CC\u00D2\u00D9\s\'\-]+$/;
        if (!nameRegex.test(trimmed)) {
            this.errors.userName = "Il nome può contenere solo lettere, spazi, apostrofi e trattini";
        }
    }
    validateAge(age) {
        if (isNaN(age) || age === null || age === undefined) {
            this.errors.age = "L'età è obbligatoria";
            return;
        }
        if (!Number.isInteger(age)) {
            this.errors.age = "L'età deve essere un numero intero";
            return;
        }
        if (age < VALIDATION_RULES.MIN_AGE) {
            this.errors.age = `L'età minima è ${VALIDATION_RULES.MIN_AGE} anni`;
            return;
        }
        if (age > VALIDATION_RULES.MAX_AGE) {
            this.errors.age = `L'età massima è ${VALIDATION_RULES.MAX_AGE} anni`;
            return;
        }
    }
    validateCourseId(courseId) {
        if (!courseId) {
            this.errors.courseId = "Seleziona un corso";
            return;
        }
        const course = AVAILABLE_COURSES.find(c => c.id === courseId);
        if (!course) {
            this.errors.courseId = "Corso non trovato";
        }
    }
    validateAgeForCourse(age, course) {
        if (age < course.minAge) {
            this.errors.courseId = `Corso non adatto: età minima richiesta ${course.minAge} anni`;
        }
    }
    validateSelectedModules(selectedModules, course) {
        if (isNaN(selectedModules) || selectedModules === null || selectedModules === undefined) {
            this.errors.selectedModules = "Numero moduli non valido";
            return;
        }
        if (!Number.isInteger(selectedModules)) {
            this.errors.selectedModules = "Numero moduli non valido: inserire un numero intero";
            return;
        }
        if (selectedModules < VALIDATION_RULES.MIN_MODULES) {
            this.errors.selectedModules = `Numero moduli non valido: minimo ${VALIDATION_RULES.MIN_MODULES}`;
            return;
        }
        if (selectedModules > course.maxModulesSelectable) {
            this.errors.selectedModules = `Numero moduli non valido: massimo ${course.maxModulesSelectable} per questo corso`;
            return;
        }
    }
    getCourseById(courseId) {
        return AVAILABLE_COURSES.find(c => c.id === courseId);
    }
}
/**
 * Funzione di utilità
 */
export function validateEnrollment(request) {
    const validator = new Validator();
    return validator.validateEnrollmentRequest(request);
}
