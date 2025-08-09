'use server';

/**
 * @fileOverview AI-powered graphical design tips generator.
 *
 * - generateDesignTips - A function that generates personalized design tips.
 * - GenerateDesignTipsInput - The input type for the generateDesignTips function.
 * - GenerateDesignTipsOutput - The return type for the generateDesignTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDesignTipsInputSchema = z.object({
  designTopic: z
    .string()
    .describe('The specific graphical design topic to get tips on.'),
  userExperienceLevel: z
    .enum(['Beginner', 'Intermediate', 'Advanced'])
    .describe('The user experience level in graphical design.'),
  stylePreference: z
    .string()
    .describe('The preferred design style of the user.'),
});
export type GenerateDesignTipsInput = z.infer<typeof GenerateDesignTipsInputSchema>;

const GenerateDesignTipsOutputSchema = z.object({
  designTip: z
    .string()
    .describe('A personalized graphical design tip based on the input.'),
});
export type GenerateDesignTipsOutput = z.infer<typeof GenerateDesignTipsOutputSchema>;

export async function generateDesignTips(input: GenerateDesignTipsInput): Promise<GenerateDesignTipsOutput> {
  return generateDesignTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDesignTipsPrompt',
  input: {schema: GenerateDesignTipsInputSchema},
  output: {schema: GenerateDesignTipsOutputSchema},
  prompt: `You are an expert graphical design coach providing personalized tips.

  Provide a design tip based on the user's specified topic, experience level, and style preference.

  Topic: {{{designTopic}}}
  Experience Level: {{{userExperienceLevel}}}
  Style Preference: {{{stylePreference}}}

  Tip:`,
});

const generateDesignTipsFlow = ai.defineFlow(
  {
    name: 'generateDesignTipsFlow',
    inputSchema: GenerateDesignTipsInputSchema,
    outputSchema: GenerateDesignTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
