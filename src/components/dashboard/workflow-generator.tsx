'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { generateWorkflowAction } from '@/app/dashboard/workflows/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import type { WorkflowOutput } from '@/ai/flows/automated-workflow-generation';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import type { Client } from '@/lib/mock-data';
import { collection } from 'firebase/firestore';


const formSchema = z.object({
  clientName: z.string().min(1, 'Please select a client.'),
  workflowType: z.enum(['followUpEmail', 'birthdayMessage']),
  serviceName: z.string().optional(),
});

export function WorkflowGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<WorkflowOutput | null>(null);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'tenants', 'tenant-1', 'clients');
  }, [firestore, user]);

  const { data: clients } = useCollection<Client>(clientsQuery);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      workflowType: 'followUpEmail',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);

    const input = {
      ...values,
      businessName: 'BizSync Pro', // This should come from tenant data
    };

    const { data, error } = await generateWorkflowAction(input);

    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    } else if (data) {
      setResult(data);
    }

    setIsLoading(false);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Automated Workflow Generator</CardTitle>
          <CardDescription>
            Use AI to create personalized client communications in seconds.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="clientName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Client</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a client" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {clients?.map((client) => (
                          <SelectItem key={client.id} value={`${client.firstName} ${client.lastName}`}>
                            {client.firstName} {client.lastName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="workflowType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Workflow Type</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-1"
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="followUpEmail" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Post-Appointment Follow-up
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="birthdayMessage" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Happy Birthday Message
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="serviceName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Service Provided (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Deep Tissue Massage"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle>Generated Content</CardTitle>
          <CardDescription>
            Review and copy the AI-generated content below.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
          {isLoading && (
            <div className="flex h-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <Sparkles className="mb-4 h-12 w-12" />
              <p>Your generated content will appear here.</p>
            </div>
          )}
          {result && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" readOnly value={result.subject} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="body">Body</Label>
                <Textarea
                  id="body"
                  readOnly
                  value={result.body}
                  className="h-64"
                />
              </div>
            </div>
          )}
        </CardContent>
        {result && (
          <CardFooter>
            <Button
              variant="outline"
              onClick={() =>
                navigator.clipboard.writeText(
                  `Subject: ${result.subject}\n\n${result.body}`
                )
              }
            >
              Copy Content
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
