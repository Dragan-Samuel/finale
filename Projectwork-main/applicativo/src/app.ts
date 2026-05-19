/**
 * Applicativo TypeScript per Iscrizione Corsi
 * LearnHub - Tema 27: Sistema iscrizione piattaforma e-learning
 * 
 * Campi: nome, eta, corso scelto, numero moduli
 * Controlli: eta minima, num moduli max, corsi base/avanzati
 * Messaggi: "Corso non adatto", "Numero moduli non valido", "Registrazione accettata"
 */

import { AVAILABLE_COURSES, EnrollmentRequest, ConfirmedEnrollment, AppPhase, ValidationErrors } from './types.js';
import { validateEnrollment } from './validator.js';
import { processEnrollmentRequest } from './bookingService.js';

/**
 * Classe principale dell'applicazione
 */
class EnrollmentApp {
    private formSection: HTMLElement;
    private processingSection: HTMLElement;
    private resultSection: HTMLElement;
    private enrollmentForm: HTMLFormElement;
    private resultContent: HTMLElement;
    private newEnrollmentBtn: HTMLButtonElement;
    private currentPhase: AppPhase = AppPhase.FORM_INPUT;

    constructor() {
        this.formSection = document.getElementById('enrollment-form-section')!;
        this.processingSection = document.getElementById('processing-section')!;
        this.resultSection = document.getElementById('result-section')!;
        this.enrollmentForm = document.getElementById('enrollment-form') as HTMLFormElement;
        this.resultContent = document.getElementById('result-content')!;
        this.newEnrollmentBtn = document.getElementById('new-enrollment-btn') as HTMLButtonElement;

        this.init();
    }

    private init(): void {
        this.populateCourseSelect();
        this.setupEventListeners();
        this.setupRealTimeValidation();
        console.log('Applicativo Iscrizione Corsi avviato');
    }

    /**
     * Popola il select dei corsi
     */
    private populateCourseSelect(): void {
        const courseSelect = document.getElementById('courseId') as HTMLSelectElement;
        
        // Raggruppa per livello
        const baseCourses = AVAILABLE_COURSES.filter(c => c.level === 'base');
        const advancedCourses = AVAILABLE_COURSES.filter(c => c.level === 'avanzato');

        // Corsi Base
        const baseGroup = document.createElement('optgroup');
        baseGroup.label = 'Corsi Base';
        baseCourses.forEach(course => {
            const option = document.createElement('option');
            option.value = course.id;
            option.textContent = `${course.name} (${course.totalModules} moduli)`;
            baseGroup.appendChild(option);
        });
        courseSelect.appendChild(baseGroup);

        // Corsi Avanzati
        const advancedGroup = document.createElement('optgroup');
        advancedGroup.label = 'Corsi Avanzati';
        advancedCourses.forEach(course => {
            const option = document.createElement('option');
            option.value = course.id;
            option.textContent = `${course.name} (${course.totalModules} moduli)`;
            advancedGroup.appendChild(option);
        });
        courseSelect.appendChild(advancedGroup);

        // Event listener per aggiornare info corso
        courseSelect.addEventListener('change', () => this.updateCourseInfo());
    }

    /**
     * Aggiorna le informazioni del corso selezionato
     */
    private updateCourseInfo(): void {
        const courseId = (document.getElementById('courseId') as HTMLSelectElement).value;
        const course = AVAILABLE_COURSES.find(c => c.id === courseId);
        
        const courseInfoDiv = document.getElementById('course-info')!;
        
        if (course) {
            courseInfoDiv.innerHTML = `
                <div class="course-details">
                    <p><strong>Livello:</strong> ${course.level}</p>
                    <p><strong>Età minima:</strong> ${course.minAge} anni</p>
                    <p><strong>Moduli disponibili:</strong> ${course.totalModules}</p>
                    <p><strong>Moduli selezionabili max:</strong> ${course.maxModulesSelectable}</p>
                    <p><strong>Prezzo base:</strong> €${course.price}</p>
                </div>
            `;
            courseInfoDiv.classList.remove('hidden');
            
            // Aggiorna max del campo moduli
            const modulesInput = document.getElementById('selectedModules') as HTMLInputElement;
            modulesInput.max = course.maxModulesSelectable.toString();
        } else {
            courseInfoDiv.classList.add('hidden');
        }
    }

    private setupEventListeners(): void {
        this.enrollmentForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.newEnrollmentBtn.addEventListener('click', () => this.resetForm());
    }

    private setupRealTimeValidation(): void {
        const inputs = this.enrollmentForm.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', (e) => {
                const target = e.target as HTMLElement;
                this.clearFieldError(target.id);
            });
        });
    }

    private async handleFormSubmit(e: Event): Promise<void> {
        e.preventDefault();

        const formData = this.collectFormData();
        const validationResult = validateEnrollment(formData);

        if (!validationResult.isValid) {
            this.displayValidationErrors(validationResult.errors);
            return;
        }

        this.clearAllErrors();
        this.setPhase(AppPhase.PROCESSING);

        try {
            const result = await processEnrollmentRequest(formData);
            this.handleEnrollmentResult(result);
        } catch (error) {
            console.error('Errore durante elaborazione:', error);
            this.displaySystemError();
        }
    }

    private collectFormData(): EnrollmentRequest {
        const getValue = (id: string): string => 
            (document.getElementById(id) as HTMLInputElement).value.trim();
        
        const getNumber = (id: string): number => {
            const value = (document.getElementById(id) as HTMLInputElement).value;
            return value ? parseInt(value, 10) : 0;
        };

        return {
            userName: getValue('userName'),
            age: getNumber('age'),
            courseId: getValue('courseId'),
            selectedModules: getNumber('selectedModules')
        };
    }

    private handleEnrollmentResult(result: { success: true; enrollment: ConfirmedEnrollment; message: string } | { success: false; errors: string[] }): void {
        if (result.success) {
            this.displaySuccess(result.enrollment, result.message);
        } else {
            this.displayEnrollmentErrors(result.errors);
        }
        this.setPhase(AppPhase.RESULT);
    }

    /**
     * Mostra successo: "Registrazione accettata"
     */
    private displaySuccess(enrollment: ConfirmedEnrollment, message: string): void {
        this.resultSection.className = 'result-section result-success';
        
        this.resultContent.innerHTML = `
            <div class="result-icon">?</div>
            <h3>${message}</h3>
            <p>La tua iscrizione è stata registrata con successo.</p>
            
            <div class="confirmation-code">
                <h4>Codice di Conferma</h4>
                <div class="code-value">${enrollment.confirmationCode}</div>
                <p style="margin-top: 10px; font-size: 0.9em;">Conserva questo codice per accedere al corso</p>
            </div>
            
            <div class="result-details">
                <h4>Dettagli Iscrizione</h4>
                <div class="detail-row">
                    <span class="detail-label">Nome:</span>
                    <span class="detail-value">${enrollment.userName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Età:</span>
                    <span class="detail-value">${enrollment.age} anni</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Corso:</span>
                    <span class="detail-value">${enrollment.courseName}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Moduli selezionati:</span>
                    <span class="detail-value">${enrollment.selectedModules}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Prezzo totale:</span>
                    <span class="detail-value">€${enrollment.totalPrice}</span>
                </div>
            </div>
            
            <p style="color: #666; margin-top: 20px;">
                Riceverai una email di conferma all'indirizzo fornito durante l'iscrizione.<br>
                Buono studio!
            </p>
        `;
    }

    /**
     * Mostra errori: "Corso non adatto" o "Numero moduli non valido"
     */
    private displayEnrollmentErrors(errors: string[]): void {
        this.resultSection.className = 'result-section result-error';
        
        const errorListHtml = errors.map(err => `<li>${err}</li>`).join('');
        
        this.resultContent.innerHTML = `
            <div class="result-icon">?</div>
            <h3>Iscrizione non completata</h3>
            <ul class="error-list">
                ${errorListHtml}
            </ul>
            <p style="color: #666; margin-top: 20px;">
                Correggi i dati e riprova.<br>
                Per assistenza contattaci al <strong>+39 06 1234567</strong>
            </p>
        `;
    }

    private displaySystemError(): void {
        this.resultSection.className = 'result-section result-error';
        this.resultContent.innerHTML = `
            <div class="result-icon">?</div>
            <h3>Si è verificato un errore</h3>
            <p style="color: #666; margin: 20px 0;">
                Non è stato possibile elaborare la tua richiesta.<br>
                Riprova più tardi o contattaci telefonicamente.
            </p>
        `;
        this.setPhase(AppPhase.RESULT);
    }

    private displayValidationErrors(errors: ValidationErrors): void {
        Object.entries(errors).forEach(([fieldId, errorMessage]) => {
            if (errorMessage) {
                this.showFieldError(fieldId, errorMessage);
            }
        });

        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    private showFieldError(fieldId: string, message: string): void {
        const input = document.getElementById(fieldId) as HTMLElement;
        const errorSpan = document.getElementById(`error-${fieldId}`);
        
        if (input) {
            input.classList.add('error');
        }
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }

    private clearFieldError(fieldId: string): void {
        const input = document.getElementById(fieldId) as HTMLElement;
        const errorSpan = document.getElementById(`error-${fieldId}`);
        
        if (input) {
            input.classList.remove('error');
        }
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }

    private clearAllErrors(): void {
        const inputs = this.enrollmentForm.querySelectorAll('.error');
        inputs.forEach(input => input.classList.remove('error'));

        const errorMessages = this.enrollmentForm.querySelectorAll('.error-message');
        errorMessages.forEach(span => span.textContent = '');
    }

    private setPhase(phase: AppPhase): void {
        this.currentPhase = phase;

        this.formSection.classList.add('hidden');
        this.processingSection.classList.add('hidden');
        this.resultSection.classList.add('hidden');

        switch (phase) {
            case AppPhase.FORM_INPUT:
                this.formSection.classList.remove('hidden');
                break;
            case AppPhase.PROCESSING:
                this.processingSection.classList.remove('hidden');
                break;
            case AppPhase.RESULT:
                this.resultSection.classList.remove('hidden');
                break;
        }
    }

    private resetForm(): void {
        this.enrollmentForm.reset();
        this.clearAllErrors();
        document.getElementById('course-info')!.classList.add('hidden');
        this.setPhase(AppPhase.FORM_INPUT);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EnrollmentApp();
});
