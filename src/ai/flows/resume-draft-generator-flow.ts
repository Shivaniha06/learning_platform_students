'use server';
/**
 * @fileOverview A Genkit flow for generating a basic resume draft.
 *
 * - resumeDraftGenerator - A function that generates a resume draft based on user skills and projects.
 * - ResumeDraftGeneratorInput - The input type for the resumeDraftGenerator function.
 * - ResumeDraftGeneratorOutput - The return type for the resumeDraftGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeDraftGeneratorInputSchema = z.object({
  userName: z.string().describe("The user's full name."),
  skills: z.array(z.string()).describe('A list of acquired skills.'),
  projects: z.array(
    z.object({
      name: z.string().describe('The name of the project.'),
      description: z.string().describe('A brief description of the project.'),
    })
  ).describe('A list of completed projects with their names and descriptions.'),
});
export type ResumeDraftGeneratorInput = z.infer<typeof ResumeDraftGeneratorInputSchema>;

const ResumeDraftGeneratorOutputSchema = z.string().describe('A drafted resume in text format.');
export type ResumeDraftGeneratorOutput = z.infer<typeof ResumeDraftGeneratorOutputSchema>;

const resumeDraftGeneratorPrompt = ai.definePrompt({
  name: 'resumeDraftGeneratorPrompt',
  input: {schema: ResumeDraftGeneratorInputSchema},
  output: {schema: ResumeDraftGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in creating professional resume drafts.
Your task is to generate a basic resume draft for a user based on their provided name, skills, and projects.
The resume should be concise, professional, and highlight the user's capabilities.
Focus on creating a strong "Skills" section and a "Projects" or "Experience" section.

---
User Name: {{{userName}}}

{{#if skills}}
Skills:
{{#each skills}}
- {{{this}}}
{{/each}}
{{/if}}

{{#if projects}}
Projects:
{{#each projects}}
- **{{name}}**: {{description}}
{{/each}}
{{/if}}

---

Please generate a professional resume draft based on the information above. Start directly with the resume content. Do not include any conversational text or preamble.`,
});

const resumeDraftGeneratorFlow = ai.defineFlow(
  {
    name: 'resumeDraftGeneratorFlow',
    inputSchema: ResumeDraftGeneratorInputSchema,
    outputSchema: ResumeDraftGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await resumeDraftGeneratorPrompt(input);
    return output!;
  }
);

export async function resumeDraftGenerator(input: ResumeDraftGeneratorInput): Promise<ResumeDraftGeneratorOutput> {
  return resumeDraftGeneratorFlow(input);
}
