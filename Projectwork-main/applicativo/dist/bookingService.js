/**
 * Modulo di servizio per la gestione delle iscrizioni ai corsi
 */
import { AVAILABLE_COURSES } from "./types.js";
/**
 * Classe EnrollmentService
 */
export class EnrollmentService {
    enrollmentCounter = 1000;
    existingEnrollments = new Map();
    getCourseById(courseId) {
        return AVAILABLE_COURSES.find(c => c.id === courseId);
    }
    generateConfirmationCode() {
        this.enrollmentCounter++;
        const randomPart = Math.floor(10000 + Math.random() * 90000);
        return `LH-${this.enrollmentCounter}${randomPart}`;
    }
    calculatePrice(course, selectedModules) {
        const pricePerModule = course.price / course.totalModules;
        return Math.round(pricePerModule * selectedModules * 100) / 100;
    }
    async processEnrollment(request) {
        await this.simulateNetworkDelay(1500);
        const course = this.getCourseById(request.courseId);
        if (!course) {
            return { success: false, errors: ["Corso non trovato"] };
        }
        if (request.age < course.minAge) {
            return { success: false, errors: [`Corso non adatto: età minima richiesta ${course.minAge} anni`] };
        }
        if (request.selectedModules > course.maxModulesSelectable) {
            return { success: false, errors: [`Numero moduli non valido: massimo ${course.maxModulesSelectable}`] };
        }
        const totalPrice = this.calculatePrice(course, request.selectedModules);
        const confirmedEnrollment = {
            ...request,
            confirmationCode: this.generateConfirmationCode(),
            confirmedAt: new Date(),
            status: "confermata",
            courseName: course.name,
            totalPrice: totalPrice
        };
        this.existingEnrollments.set(confirmedEnrollment.confirmationCode, confirmedEnrollment);
        console.log("Iscrizione confermata:", confirmedEnrollment);
        return { success: true, enrollment: confirmedEnrollment, message: "Registrazione accettata" };
    }
    getAllEnrollments() {
        return Array.from(this.existingEnrollments.values());
    }
    simulateNetworkDelay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
export const enrollmentService = new EnrollmentService();
export async function processEnrollmentRequest(request) {
    return enrollmentService.processEnrollment(request);
}
