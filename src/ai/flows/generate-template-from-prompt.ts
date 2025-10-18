// src/ai/flows/generate-template-from-prompt.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating whiteboard templates from a text prompt.
 *
 * generateTemplate - A function that generates a whiteboard template based on a text prompt.
 * GenerateTemplateInput - The input type for the generateTemplate function.
 * GenerateTemplateOutput - The return type for the generateTemplate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTemplateInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired whiteboard template.'),
});
export type GenerateTemplateInput = z.infer<typeof GenerateTemplateInputSchema>;

const GenerateTemplateOutputSchema = z.object({
  templateContent: z.string().describe('The generated whiteboard template content in a suitable format (e.g., JSON, SVG).'),
});
export type GenerateTemplateOutput = z.infer<typeof GenerateTemplateOutputSchema>;

export async function generateTemplate(input: GenerateTemplateInput): Promise<GenerateTemplateOutput> {
  return generateTemplateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTemplatePrompt',
  input: {schema: GenerateTemplateInputSchema},
  output: {schema: GenerateTemplateOutputSchema},
  prompt: `You are an expert whiteboard template generator. Please generate a whiteboard template based on the following prompt:\n\nPrompt: {{{prompt}}}\n\nThe template content should be structured and well-formatted, suitable for direct use in a whiteboard application. Be creative and provide reasonable content. If a grid is requested, generate reasonable data for the grid.`, // Added detailed instructions
});

const generateTemplateFlow = ai.defineFlow(
  {
    name: 'generateTemplateFlow',
    inputSchema: GenerateTemplateInputSchema,
    outputSchema: GenerateTemplateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
