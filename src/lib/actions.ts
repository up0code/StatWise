"use server";

import { z } from "zod";
import { getPersonalizedLearningPath, type PersonalizedLearningPathInput } from "@/ai/flows/personalized-learning-paths";

const newsletterSchema = z.object({
    email: z.string().email({ message: "Invalid email address." }),
    interest: z.string().min(1, { message: "Please select an interest." }),
});

export async function subscribeToNewsletter(prevState: any, formData: FormData) {
    const validatedFields = newsletterSchema.safeParse({
        email: formData.get('email'),
        interest: formData.get('interest'),
    });

    if (!validatedFields.success) {
        return {
            message: validatedFields.error.flatten().fieldErrors,
        };
    }

    // In a real application, you would save this to your database or email list service.
    console.log("New newsletter subscription:", validatedFields.data);

    return {
        message: "Thank you for subscribing!",
    };
}

const contactSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Invalid email address." }),
    inquiry: z.string().min(1, { message: "Please select an inquiry type." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
    const validatedFields = contactSchema.safeParse({
        name: formData.get('name'),
        email: formData.get('email'),
        inquiry: formData.get('inquiry'),
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            message: validatedFields.error.flatten().fieldErrors,
        };
    }

    // In a real application, you would send an email or save this to a database.
    console.log("New contact form submission:", validatedFields.data);

    return {
        message: "Thank you for your message! We will get back to you soon.",
    };
}


export async function generateLearningPathAction(input: PersonalizedLearningPathInput) {
    try {
        const learningPath = await getPersonalizedLearningPath(input);
        return { success: true, data: learningPath };
    } catch (error) {
        console.error("Error generating learning path:", error);
        return { success: false, error: "Failed to generate learning path. Please try again." };
    }
}
