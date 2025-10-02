'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Appointment, Client } from '@/lib/mock-data';

interface CreateAppointmentDialogProps {
  clients: Client[];
  onAppointmentCreate: (appointment: Appointment) => void;
}

export function CreateAppointmentDialog({
  clients,
  onAppointmentCreate,
}: CreateAppointmentDialogProps) {
  const [clientId, setClientId] = useState('');
  const [service, setService] = useState('');
  const [dateTime, setDateTime] = useState('');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!clientId || !service || !dateTime) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out all fields to create an appointment.',
      });
      return;
    }

    const newAppointment: Appointment = {
      id: `apt-${Math.random().toString(36).substr(2, 9)}`,
      tenantId: 'tenant-1',
      clientId: clientId,
      staffId: 'user-1', // Mock staff
      serviceId: service,
      startTime: new Date(dateTime).toISOString(),
      endTime: new Date(new Date(dateTime).getTime() + 60 * 60 * 1000).toISOString(), // Assume 1 hour duration
      status: 'confirmed',
    };

    onAppointmentCreate(newAppointment);

    toast({
      title: 'Appointment Created',
      description: 'The new appointment has been successfully booked.',
    });

    // Reset form
    setClientId('');
    setService('');
    setDateTime('');
  };

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>New Appointment</DialogTitle>
        <DialogDescription>
          Fill in the details below to book a new appointment.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="client" className="text-right">
            Client
          </Label>
          <Select onValueChange={setClientId} value={clientId}>
            <SelectTrigger id="client" className="col-span-3">
              <SelectValue placeholder="Select a client" />
            </SelectTrigger>
            <SelectContent>
              {clients.map((client) => (
                <SelectItem
                  key={client.id}
                  value={client.id}
                >{`${client.firstName} ${client.lastName}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="service" className="text-right">
            Service
          </Label>
          <Input
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="col-span-3"
            placeholder="e.g., Deep Tissue Massage"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="datetime" className="text-right">
            Date & Time
          </Label>
          <Input
            id="datetime"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="col-span-3"
          />
        </div>
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="secondary">
            Cancel
          </Button>
        </DialogClose>
        <DialogClose asChild>
            <Button type="submit" onClick={handleSubmit}>
                Create Appointment
            </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
}
