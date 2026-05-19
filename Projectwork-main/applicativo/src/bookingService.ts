import {
    EnrollmentRequest,
    ConfirmedEnrollment,
    EnrollmentResult,
    AVAILABLE_COURSES
} from './types.js';

export class EnrollmentService {
    private enrollmentCounter = 1000;
    private existingEnrollments: Map<string, ConfirmedEnrollment> = new Map();

    private getCourseById(courseId: string) {
        return AVAILABLE_COURSES.find(c => c.id === courseId);
    }

    private generateConfirmationCode(): string {
        this.enrollmentCounter++;
        const randomPart = Math.floor(10000 + Math.random() * 90000);
        return LH-;
    }

    private calculatePrice(course: any, selectedModules: number): number {
        const pricePerModule = course.price / course.totalModules;
        return Math.round(pricePerModule * selectedModules * 100) / 100;
    }

    async processEnrollment(request: EnrollmentRequest): Promise<EnrollmentResult> {
        await this.simulateNetworkDelay(1500);

        const course = this.getCourseById(request.courseId);

        if (!course) {
            return {
                success: false,
                errors: ['Corso non trovato']
            };
        }

        if (request.age < course.minAge) {
            return {
                success: false,
                errors: [Corso non adatto: età minima richiesta  anni]
            };
        }

        if (request.selectedModules > course.maxModulesSelectable) {
            return {
                success: false,
                errors: [Numero moduli non valido: massimo ]
            };
        }

        const totalPrice = this.calculatePrice(course, request.selectedModules);

        const confirmedEnrollment: ConfirmedEnrollment = {
            ...request,
            confirmationCode: this.generateConfirmationCode(),
            confirmedAt: new Date(),
            status: 'confermata',
            courseName: course.name,
            totalPrice: totalPrice
        };

        this.existingEnrollments.set(confirmedEnrollment.confirmationCode, confirmedEnrollment);

        console.log('Iscrizione confermata:', confirmedEnrollment);

        return {
            success: true,
            enrollment: confirmedEnrollment,
            message: 'Registrazione accettata'
        };
    }

    getAllEnrollments(): ConfirmedEnrollment[] {
        return Array.from(this.existingEnrollments.values());
    }

    private simulateNetworkDelay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

export const enrollmentService = new EnrollmentService();

export async function processEnrollmentRequest(request: EnrollmentRequest): Promise<EnrollmentResult> {
    return enrollmentService.processEnrollment(request);
}
