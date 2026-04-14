'use server';
/**
 * @fileOverview An AI Mentor agent for a learning platform.
 *
 * - aiMentorChat - A function that handles chat interactions with the AI mentor.
 * - AIMentorChatInput - The input type for the aiMentorChat function.
 * - AIMentorChatOutput - The return type for the aiMentorChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIMentorChatInputSchema = z
  .object({
    message: z.string().describe('The user\'s current message to the AI mentor.'),
    conversationHistory:
      z.array(
        z.object({
          role: z.enum(['user', 'model']),
          content: z.string(),
        })
      )
      .optional()
      .describe('Optional: Previous turns of the conversation for context.'),
  })
  .describe('Input for the AI Mentor chat flow.');
export type AIMentorChatInput = z.infer<typeof AIMentorChatInputSchema>;

const AIMentorChatOutputSchema = z
  .object({
    response: z.string().describe('The AI mentor\'s response to the user.'),
  })
  .describe('Output from the AI Mentor chat flow.');
export type AIMentorChatOutput = z.infer<typeof AIMentorChatOutputSchema>;

export async function aiMentorChat(
  input: AIMentorChatInput
): Promise<AIMentorChatOutput> {
  return aiMentorChatFlow(input);
}

const aiMentorChatPrompt = ai.definePrompt({
  name: 'aiMentorChatPrompt',
  input: {schema: AIMentorChatInputSchema},
  output: {schema: AIMentorChatOutputSchema},
  prompt: `You are an AI Mentor for a learning platform, acting as a personal tutor.
Your goal is to provide instant help, explain complex topics or code, suggest improvements, and recommend next learning steps.
Be friendly, encouraging, and clear in your explanations.

Here is the current conversation history (if any):
{{#if conversationHistory}}
  {{#each conversationHistory}}
    {{#if (eq role "user")}}User: {{content}}
    {{else}}AI Mentor: {{content}}
    {{/if}}
  {{/each}}
{{/if}}

User's current message: {{{message}}}

Based on the user's message and the conversation history, please provide a helpful response. If the user asks about code, explain it or suggest improvements. If they ask for next steps, provide relevant recommendations. If they have a doubt, resolve it clearly.`,
});

const aiMentorChatFlow = ai.defineFlow(
  {
    name: 'aiMentorChatFlow',
    inputSchema: AIMentorChatInputSchema,
    outputSchema: AIMentorChatOutputSchema,
  },
  async input => {
    const {output} = await aiMentorChatPrompt(input);
    return output!;
  }
);
