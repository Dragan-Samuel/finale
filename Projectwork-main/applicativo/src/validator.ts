import {
    EnrollmentRequest,
    ValidationErrors,
    ValidationResult,
    AVAILABLE_COURSES,
    VALIDATION_RULES,
    Course
} from './types.js';

export class Validator {
    private errors: ValidationErrors = {};

    validateEnrollmentRequest(request: EnrollmentRequest): ValidationResult {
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
            return {
                isValid: false,
                errors: this.errors
            };
        }

        return {
            isValid: true,
            errors: null
        };
    }

    private validateUserName(userName: string): void {
        const trimmed = userName.trim();

        if (!trimmed) {
            this.errors.userName = 'Il nome è obbligatorio';
            return;
        }

        if (trimmed.length < 2) {
            this.errors.userName = 'Il nome deve contenere almeno 2 caratteri';
            return;
        }

        const nameRegex = /^[a-zA-ZàèéìòùÀÈÉÌÒÙ\s'\-]+$/;
        if (!nameRegex.test(trimmed)) {
            this.errors.userName = 'Il nome può contenere solo lettere, spazi, apostrofi e trattini';
        }
    }

    private validateAge(age: number): void {
        if (isNaN(age) || age === null || age === undefined) {
            this.errors.age = 'L\'età è obbligatoria';
            return;
        }

        if (!Number.isInteger(age)) {
            this.errors.age = 'L\'età deve essere un numero intero';
            return;
        }

        if (age < VALIDATION_RULES.MIN_AGE) {
            this.errors.age = L'età minima è  anni;
            return;
        }

        if (age > VALIDATION_RULES.MAX_AGE) {
            this.errors.age = L'età massima è  anni;
            return;
        }
    }

    private validateCourseId(courseId: string): void {
        if (!courseId) {
            this.errors.courseId = 'Seleziona un corso';
            return;
        }

        const course = AVAILABLE_COURSES.find(c => c.id === courseId);
        if (!course) {
            this.errors.courseId = 'Corso non trovato';
        }
    }

    private validateAgeForCourse(age: number, course: Course): void {
        if (age < course.minAge) {
            this.errors.courseId = Corso non adatto: età minima richiesta  anni;
        }
    }

    private validateSelectedModules(selectedModules: number, course: Course): void {
        if (isNaN(selectedModules) || selectedModules === null || selectedModules === undefined) {
            this.errors.selectedModules = 'Numero moduli non valido';
            return;
        }

        if (!Number.isInteger(selectedModules)) {
            this.errors.selectedModules = 'Numero moduli non valido: inserire un numero intero';
            return;
        }

        if (selectedModules < VALIDATION_RULES.MIN_MODULES) {
            this.errors.selectedModules = Numero moduli non valido: minimo ;
            return;
        }

        if (selectedModules > course.maxModulesSelectable) {
            this.errors.selectedModules = Numero moduli non valido: massimo  per questo corso;
            return;
        }
    }

    private getCourseById(courseId: string): Course | undefined {
        return AVAILABLE_COURSES.find(c => c.id === courseId);
    }
}

export function validateEnrollment(request: EnrollmentRequest): ValidationResult {
    const validator = new Validator();
    return validator.validateEnrollmentRequest(request);
}
