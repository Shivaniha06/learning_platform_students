'use server';
/**
 * @fileOverview A Genkit flow for generating practice tasks based on user's domain, level, and topic.
 *
 * - practiceTaskGenerator - A function that generates practice tasks.
 * - PracticeTaskGeneratorInput - The input type for the practiceTaskGenerator function.
 * - PracticeTaskGeneratorOutput - The return type for the practiceTaskGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const PracticeTaskGeneratorInputSchema = z.object({
  domain: z.string().describe('The user\'s chosen career domain (e.g., Full Stack Development, Data Science).'),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The user\'s current learning level.'),
  topic: z.string().describe('The specific learning topic for which practice tasks are to be generated.'),
});
export type PracticeTaskGeneratorInput = z.infer<typeof PracticeTaskGeneratorInputSchema>;

// Task Schema
const TaskSchema = z.object({
  type: z.enum(['MCQ', 'Fill-in-the-Blank', 'Coding Challenge']).describe('The type of practice task.'),
  question: z.string().describe('The question or problem statement for the task.'),
  options: z.array(z.string()).optional().describe('An array of possible answers for MCQ type tasks.'),
  correct_answer: z.string().describe('The correct answer for MCQ or fill-in-the-blank tasks, or a description of the expected solution for coding challenges.'),
  code_template: z.string().optional().describe('An optional code snippet template for coding challenges.'),
  hints: z.array(z.string()).optional().describe('Optional hints to help the user solve the task.'),
  explanation: z.string().optional().describe('An optional explanation for the correct answer or solution.'),
});

// Output Schema
const PracticeTaskGeneratorOutputSchema = z.object({
  tasks: z.array(TaskSchema).describe('An array of generated practice tasks.'),
});
export type PracticeTaskGeneratorOutput = z.infer<typeof PracticeTaskGeneratorOutputSchema>;

// Wrapper function
export async function practiceTaskGenerator(input: PracticeTaskGeneratorInput): Promise<PracticeTaskGeneratorOutput> {
  return practiceTaskGeneratorFlow(input);
}

// Genkit Prompt Definition
const prompt = ai.definePrompt({
  name: 'practiceTaskGeneratorPrompt',
  input: { schema: PracticeTaskGeneratorInputSchema },
  output: { schema: PracticeTaskGeneratorOutputSchema },
  prompt: `You are an expert educator and task generator for a learning platform.
Generate 3 diverse practice tasks (MCQ, Fill-in-the-Blank, Coding Challenge) for a user studying "{{{topic}}}" in the "{{{domain}}}" domain at a "{{{level}}}" level.
Ensure the tasks are relevant to the topic, domain, and difficulty level.

For 'MCQ' tasks, provide a question, 4 distinct options, and the single correct answer.
For 'Fill-in-the-Blank' tasks, provide a question with "__BLANK__" indicating where the answer goes, and the correct answer.
For 'Coding Challenge' tasks, provide a problem statement, an optional code template, and a description of the expected solution.

Ensure the output is a JSON array of tasks matching the specified schema.

Domain: {{{domain}}}
Level: {{{level}}}
Topic: {{{topic}}}`,
});

// Genkit Flow Definition
const practiceTaskGeneratorFlow = ai.defineFlow(
  {
    name: 'practiceTaskGeneratorFlow',
    inputSchema: PracticeTaskGeneratorInputSchema,
    outputSchema: PracticeTaskGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate practice tasks.');
    }
    return output;
  }
);
