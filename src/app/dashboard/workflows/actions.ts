'use server';

import {
  generateWorkflow,
  type WorkflowInput,
  type WorkflowOutput,
} from '@/ai/flows/automated-workflow-generation';

export async function generateWorkflowAction(
  input: WorkflowInput
): Promise<{ data: WorkflowOutput | null; error: string | null }> {
  try {
    const result = await generateWorkflow(input);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate workflow: ${errorMessage}` };
  }
}
