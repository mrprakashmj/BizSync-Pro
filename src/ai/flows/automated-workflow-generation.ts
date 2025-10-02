'use server';

/**
 * @fileOverview This file defines a Genkit flow for automating client communication workflows,
 * such as generating personalized follow-up emails and birthday messages.
 *
 * - generateWorkflow - A function that generates automated workflows for client communication.
 * - WorkflowInput - The input type for the generateWorkflow function.
 * - WorkflowOutput - The return type for the generateWorkflow function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkflowInputSchema = z.object({
  clientName: z.string().describe('The name of the client.'),
  businessName: z.string().describe('The name of the business.'),
  workflowType: z
    .enum(['followUpEmail', 'birthdayMessage'])
    .describe('The type of workflow to generate (followUpEmail or birthdayMessage).'),
  serviceName: z.string().optional().describe('The name of the service provided (optional).'),
  dateOfService: z.string().optional().describe('The date the service was provided (optional).'),
});
export type WorkflowInput = z.infer<typeof WorkflowInputSchema>;

const WorkflowOutputSchema = z.object({
  subject: z.string().describe('The subject line of the generated email or message.'),
  body: z.string().describe('The body of the generated email or message.'),
});
export type WorkflowOutput = z.infer<typeof WorkflowOutputSchema>;

export async function generateWorkflow(input: WorkflowInput): Promise<WorkflowOutput> {
  return automatedWorkflowFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatedWorkflowPrompt',
  input: {schema: WorkflowInputSchema},
  output: {schema: WorkflowOutputSchema},
  prompt: `You are an AI assistant designed to generate automated workflows for client communication.

  Based on the given information, create a personalized {{workflowType}} for {{clientName}} from {{businessName}}.

  Here are some details to consider:
  {{#if serviceName}}
  Service provided: {{serviceName}}
  {{/if}}
  {{#if dateOfService}}
  Date of service: {{dateOfService}}
  {{/if}}

  The workflow should be engaging and relevant to the client.

  Output the subject and body of the {{workflowType}}.
  `,
});

const automatedWorkflowFlow = ai.defineFlow(
  {
    name: 'automatedWorkflowFlow',
    inputSchema: WorkflowInputSchema,
    outputSchema: WorkflowOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
