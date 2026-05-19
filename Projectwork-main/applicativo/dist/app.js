/**
 * Applicativo TypeScript per Iscrizione Corsi
 * LearnHub - Tema 27
 */
import { AVAILABLE_COURSES, AppPhase } from "./types.js";
import { validateEnrollment } from "./validator.js";
import { processEnrollmentRequest } from "./bookingService.js";
/**
 * Classe principale
 */
class EnrollmentApp {
    formSection;
    processingSection;
    resultSection;
    enrollmentForm;
    resultContent;
    newEnrollmentBtn;
    currentPhase = AppPhase.FORM_INPUT;
    constructor() {
        this.formSection = document.getElementById("enrollment-form-section");
        this.processingSection = document.getElementById("processing-section");
        this.resultSection = document.getElementById("result-section");
        this.enrollmentForm = document.getElementById("enrollment-form");
        this.resultContent = document.getElementById("result-content");
        this.newEnrollmentBtn = document.getElementById("new-enrollment-btn");
        this.init();
    }
    init() {
        this.populateCourseSelect();
        this.setupEventListeners();
        this.setupRealTimeValidation();
        console.log("Applicativo Iscrizione Corsi avviato");
    }
    populateCourseSelect() {
        const courseSelect = document.getElementById("courseId");
        const baseCourses = AVAILABLE_COURSES.filter(c => c.level === "base");
        const advancedCourses = AVAILABLE_COURSES.filter(c => c.level === "avanzato");
        const baseGroup = document.createElement("optgroup");
        baseGroup.label = "Corsi Base";
        baseCourses.forEach(course => {
            const option = document.createElement("option");
            option.value = course.id;
            option.textContent = `${course.name} (${course.totalModules} moduli)`;
            baseGroup.appendChild(option);
        });
        courseSelect.appendChild(baseGroup);
        const advancedGroup = document.createElement("optgroup");
        advancedGroup.label = "Corsi Avanzati";
        advancedCourses.forEach(course => {
            const option = document.createElement("option");
            option.value = course.id;
            option.textContent = `${course.name} (${course.totalModules} moduli)`;
            advancedGroup.appendChild(option);
        });
        courseSelect.appendChild(advancedGroup);
        courseSelect.addEventListener("change", () => this.updateCourseInfo());
    }
    updateCourseInfo() {
        const courseId = document.getElementById("courseId").value;
        const course = AVAILABLE_COURSES.find(c => c.id === courseId);
        const courseInfoDiv = document.getElementById("course-info");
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
            courseInfoDiv.classList.remove("hidden");
            const modulesInput = document.getElementById("selectedModules");
            modulesInput.max = course.maxModulesSelectable.toString();
        } else {
            courseInfoDiv.classList.add("hidden");
        }
    }
    setupEventListeners() {
        this.enrollmentForm.addEventListener("submit", (e) => this.handleFormSubmit(e));
        this.newEnrollmentBtn.addEventListener("click", () => this.resetForm());
    }
    setupRealTimeValidation() {
        const inputs = this.enrollmentForm.querySelectorAll("input, select");
        inputs.forEach(input => {
            input.addEventListener("input", (e) => {
                const target = e.target;
                this.clearFieldError(target.id);
            });
        });
    }
    async handleFormSubmit(e) {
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
            console.error("Errore durante elaborazione:", error);
            this.displaySystemError();
        }
    }
    collectFormData() {
        const getValue = (id) => document.getElementById(id).value.trim();
        const getNumber = (id) => {
            const value = document.getElementById(id).value;
            return value ? parseInt(value, 10) : 0;
        };
        return {
            userName: getValue("userName"),
            age: getNumber("age"),
            courseId: getValue("courseId"),
            selectedModules: getNumber("selectedModules")
        };
    }
    handleEnrollmentResult(result) {
        if (result.success) {
            this.displaySuccess(result.enrollment, result.message);
        } else {
            this.displayEnrollmentErrors(result.errors);
        }
        this.setPhase(AppPhase.RESULT);
    }
    displaySuccess(enrollment, message) {
        this.resultSection.className = "result-section result-success";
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
                Riceverai una email di conferma.<br>
                Buono studio!
            </p>
        `;
    }
    displayEnrollmentErrors(errors) {
        this.resultSection.className = "result-section result-error";
        const errorListHtml = errors.map(err => `<li>${err}</li>`).join("");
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
    displaySystemError() {
        this.resultSection.className = "result-section result-error";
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
    displayValidationErrors(errors) {
        Object.entries(errors).forEach(([fieldId, errorMessage]) => {
            if (errorMessage) {
                this.showFieldError(fieldId, errorMessage);
            }
        });
        const firstError = document.querySelector(".error");
        if (firstError) {
            firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }
    showFieldError(fieldId, message) {
        const input = document.getElementById(fieldId);
        const errorSpan = document.getElementById(`error-${fieldId}`);
        if (input) {
            input.classList.add("error");
        }
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }
    clearFieldError(fieldId) {
        const input = document.getElementById(fieldId);
        const errorSpan = document.getElementById(`error-${fieldId}`);
        if (input) {
            input.classList.remove("error");
        }
        if (errorSpan) {
            errorSpan.textContent = "";
        }
    }
    clearAllErrors() {
        const inputs = this.enrollmentForm.querySelectorAll(".error");
        inputs.forEach(input => input.classList.remove("error"));
        const errorMessages = this.enrollmentForm.querySelectorAll(".error-message");
        errorMessages.forEach(span => span.textContent = "");
    }
    setPhase(phase) {
        this.currentPhase = phase;
        this.formSection.classList.add("hidden");
        this.processingSection.classList.add("hidden");
        this.resultSection.classList.add("hidden");
        switch (phase) {
            case AppPhase.FORM_INPUT:
                this.formSection.classList.remove("hidden");
                break;
            case AppPhase.PROCESSING:
                this.processingSection.classList.remove("hidden");
                break;
            case AppPhase.RESULT:
                this.resultSection.classList.remove("hidden");
                break;
        }
    }
    resetForm() {
        this.enrollmentForm.reset();
        this.clearAllErrors();
        document.getElementById("course-info").classList.add("hidden");
        this.setPhase(AppPhase.FORM_INPUT);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    new EnrollmentApp();
});
