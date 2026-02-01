'use server';

/**
 * @fileOverview Provides personalized learning paths based on user's statistical background and career goals.
 *
 * Exports:
 *   - `getPersonalizedLearningPath`:  Function to get a personalized learning path.
 *   - `PersonalizedLearningPathInput`: Input type for the `getPersonalizedLearningPath` function.
 *   - `PersonalizedLearningPathOutput`: Output type for the `getPersonalizedLearningPath` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  statisticalBackground: z
    .string()
    .describe('The user\'s current statistical background.'),
  careerGoals: z.string().describe('The user\'s career goals.'),
});

export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const LearningResourceSchema = z.object({
  title: z.string().describe('The title of the learning resource.'),
  description: z.string().describe('A brief description of the resource.'),
  type: z.enum(['course', 'book', 'tutorial']).describe('The type of resource.'),
  url: z.string().url().describe('The URL where the resource can be accessed.'),
});

const LearningPathSegmentSchema = z.object({
  topic: z.string().describe('The topic covered in this segment.'),
  resources: z.array(LearningResourceSchema).describe('Learning resources for this segment.'),
  estimatedDuration: z.string().describe('Estimated duration to complete this segment (e.g., 2 weeks).'),
});

const PersonalizedLearningPathOutputSchema = z.object({
  learningPath: z.array(LearningPathSegmentSchema).describe('A sequence of learning path segments.'),
  overallDifficulty: z.enum(['beginner', 'intermediate', 'advanced']).describe('The overall difficulty level of the learning path.'),
  estimatedCompletionTime: z.string().describe('The estimated time to complete the entire learning path (e.g., 3 months).'),
});

export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function getPersonalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an expert in applied statistics and creating personalized learning paths.

  Based on the user's statistical background and career goals, create a personalized learning path with recommended resources.

  Statistical Background: {{{statisticalBackground}}}
  Career Goals: {{{careerGoals}}}

  Consider the user's background and goals to provide a learning path that is tailored to their needs. 
  The learning path should include a sequence of segments, each with a topic, learning resources, and estimated duration.
  The resources should include a title, brief description, type (course, book, tutorial) and URL. Only provide real URLs, do not make them up.
  The learning path should also have an overall difficulty level (beginner, intermediate, advanced) and estimated completion time.
  Make sure each learning resource has a type of either \"course\", \"book\", or \"tutorial\".
  `,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
