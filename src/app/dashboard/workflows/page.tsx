import { WorkflowGenerator } from '@/components/dashboard/workflow-generator';

export default function WorkflowsPage() {
  return (
    <div>
      <h1 className="mb-6 font-headline text-3xl font-bold">
        AI Workflow Assistant
      </h1>
      <WorkflowGenerator />
    </div>
  );
}
