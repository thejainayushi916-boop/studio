'use server';
/**
 * @fileOverview An AI agent that generates insightful reports on inventory levels and sales trends.
 *
 * - generateInsightfulReports - A function that generates reports with insights.
 * - GenerateInsightfulReportsInput - The input type for the generateInsightfulReports function.
 * - GenerateInsightfulReportsOutput - The return type for the generateInsightfulReports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInsightfulReportsInputSchema = z.object({
  inventoryData: z.string().describe('JSON string of current inventory levels.'),
  salesData: z.string().describe('JSON string of recent sales trends.'),
});
export type GenerateInsightfulReportsInput = z.infer<typeof GenerateInsightfulReportsInputSchema>;

const GenerateInsightfulReportsOutputSchema = z.object({
  report: z.string().describe('A detailed report with insights on inventory levels and sales trends, highlighting important observations and anomalies.'),
});
export type GenerateInsightfulReportsOutput = z.infer<typeof GenerateInsightfulReportsOutputSchema>;

export async function generateInsightfulReports(input: GenerateInsightfulReportsInput): Promise<GenerateInsightfulReportsOutput> {
  return generateInsightfulReportsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInsightfulReportsPrompt',
  input: {schema: GenerateInsightfulReportsInputSchema},
  output: {schema: GenerateInsightfulReportsOutputSchema},
  prompt: `You are an expert business analyst specializing in inventory management and sales trends.

You will receive data on inventory levels and sales trends. Your task is to generate a comprehensive report that provides insights, highlights important observations, and identifies any anomalies or potential issues.

Inventory Data: {{{inventoryData}}}
Sales Data: {{{salesData}}}

Report should be detailed and provide actionable insights for the manager to make informed decisions.`,
});

const generateInsightfulReportsFlow = ai.defineFlow(
  {
    name: 'generateInsightfulReportsFlow',
    inputSchema: GenerateInsightfulReportsInputSchema,
    outputSchema: GenerateInsightfulReportsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
