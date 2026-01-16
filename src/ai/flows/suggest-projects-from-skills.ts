'use server';

/**
 * @fileOverview An AI agent that suggests projects based on user skills.
 *
 * - suggestProjectsFromSkills - A function that suggests projects based on user skills.
 * - SuggestProjectsFromSkillsInput - The input type for the suggestProjectsFromSkills function.
 * - SuggestProjectsFromSkillsOutput - The return type for the suggestProjectsFromSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectsFromSkillsInputSchema = z.object({
  skills: z
    .string()
    .describe('A comma-separated list of skills that the user possesses.'),
});
export type SuggestProjectsFromSkillsInput = z.infer<
  typeof SuggestProjectsFromSkillsInputSchema
>;

const SuggestProjectsFromSkillsOutputSchema = z.object({
  projects: z
    .string()
    .describe(
      'A comma-separated list of project suggestions based on the user skills.'
    ),
});
export type SuggestProjectsFromSkillsOutput = z.infer<
  typeof SuggestProjectsFromSkillsOutputSchema
>;

export async function suggestProjectsFromSkills(
  input: SuggestProjectsFromSkillsInput
): Promise<SuggestProjectsFromSkillsOutput> {
  return suggestProjectsFromSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectsFromSkillsPrompt',
  input: {schema: SuggestProjectsFromSkillsInputSchema},
  output: {schema: SuggestProjectsFromSkillsOutputSchema},
  prompt: `You are a project suggestion expert. Given a user's skills, you will suggest projects that the user can work on to improve their skills.

Skills: {{{skills}}}

Project Suggestions:`,
});

const suggestProjectsFromSkillsFlow = ai.defineFlow(
  {
    name: 'suggestProjectsFromSkillsFlow',
    inputSchema: SuggestProjectsFromSkillsInputSchema,
    outputSchema: SuggestProjectsFromSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
