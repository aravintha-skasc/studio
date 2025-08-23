'use server';

/**
 * @fileOverview Summarizes the alert log to identify frequent issues and potential causes.
 *
 * - summarizeAlerts - A function that summarizes the alert log.
 * - SummarizeAlertsInput - The input type for the summarizeAlerts function.
 * - SummarizeAlertsOutput - The return type for the summarizeAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAlertsInputSchema = z.object({
  alertLog: z
    .string()
    .describe('A string containing the alert log to be summarized.'),
});
export type SummarizeAlertsInput = z.infer<typeof SummarizeAlertsInputSchema>;

const SummarizeAlertsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the alert log, highlighting the most frequent issues and their potential causes.'
    ),
});
export type SummarizeAlertsOutput = z.infer<typeof SummarizeAlertsOutputSchema>;

export async function summarizeAlerts(input: SummarizeAlertsInput): Promise<SummarizeAlertsOutput> {
  return summarizeAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAlertsPrompt',
  input: {schema: SummarizeAlertsInputSchema},
  output: {schema: SummarizeAlertsOutputSchema},
  prompt: `You are an AI assistant specializing in water quality analysis.

  You are provided with an alert log from a rural water management system. Your task is to summarize the log, identifying the most frequent issues and their potential causes. Provide a concise summary that helps users quickly understand overall water quality trends without needing to read through individual alerts.

  Alert Log:
  {{alertLog}}`,
});

const summarizeAlertsFlow = ai.defineFlow(
  {
    name: 'summarizeAlertsFlow',
    inputSchema: SummarizeAlertsInputSchema,
    outputSchema: SummarizeAlertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
