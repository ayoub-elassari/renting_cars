'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating car content.
 *
 * - generateCarContent - A function that handles the generation of car taglines and descriptions.
 * - AdminCarContentGeneratorInput - The input type for the generateCarContent function.
 * - AdminCarContentGeneratorOutput - The return type for the generateCarContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AdminCarContentGeneratorInputSchema = z.object({
  carName: z.string().describe('The name of the car (e.g., "Range Rover Sport").'),
  carMake: z.string().describe('The make of the car (e.g., "Land Rover").'),
  carModel: z.string().describe('The model of the car (e.g., "Sport").'),
  carYear: z.number().int().min(1900).max(2100).describe('The manufacturing year of the car.'),
  keyFeatures: z.array(z.string()).describe('A list of key features for the car (e.g., "panoramic sunroof", "heated seats").'),
  keywords: z.array(z.string()).optional().describe('Optional keywords to guide content generation.'),
});
export type AdminCarContentGeneratorInput = z.infer<typeof AdminCarContentGeneratorInputSchema>;

const AdminCarContentGeneratorOutputSchema = z.object({
  tagline: z.string().describe('A short, compelling tagline for the car (1-5 words).'),
  description: z.string().describe('A concise, engaging description for the car (1-3 sentences).'),
});
export type AdminCarContentGeneratorOutput = z.infer<typeof AdminCarContentGeneratorOutputSchema>;

export async function generateCarContent(input: AdminCarContentGeneratorInput): Promise<AdminCarContentGeneratorOutput> {
  return adminCarContentGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adminCarContentGeneratorPrompt',
  input: { schema: AdminCarContentGeneratorInputSchema },
  output: { schema: AdminCarContentGeneratorOutputSchema },
  prompt: `You are an expert automotive copywriter. Your task is to generate a compelling tagline and a concise description for a luxury car listing.

Car Details:
- Name: {{{carName}}}
- Make: {{{carMake}}}
- Model: {{{carModel}}}
- Year: {{{carYear}}}
- Key Features: {{#each keyFeatures}}- {{{this}}}
{{/each}}
{{#if keywords}}- Keywords: {{#each keywords}}- {{{this}}}
{{/each}}
{{/if}}

Guidelines:
- Tagline: Be catchy, short (1-5 words), and highlight a key aspect (luxury, performance, comfort).
- Description: Be engaging, 1-3 sentences long, and emphasize the car's appeal.
- Focus on a premium, high-end feel.

Generate the tagline and description in the specified JSON format.`,
});

const adminCarContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminCarContentGeneratorFlow',
    inputSchema: AdminCarContentGeneratorInputSchema,
    outputSchema: AdminCarContentGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
