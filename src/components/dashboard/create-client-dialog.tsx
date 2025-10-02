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
import { useToast } from '@/hooks/use-toast';
import type { Client } from '@/lib/mock-data';

interface CreateClientDialogProps {
  onClientCreate: (client: Omit<Client, 'id' | 'tenantId' | 'logoUrl'>) => void;
}

export function CreateClientDialog({ onClientCreate }: CreateClientDialogProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (!firstName || !lastName || !email) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please fill out first name, last name, and email.',
      });
      return;
    }

    onClientCreate({
      firstName,
      lastName,
      email,
      phone,
      notes: '',
    });

    toast({
      title: 'Client Created',
      description: `${firstName} ${lastName} has been added to your client list.`,
    });

    // Reset form
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
  };

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Add New Client</DialogTitle>
        <DialogDescription>
          Fill in the details below to add a new client.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="firstName" className="text-right">
            First Name
          </Label>
          <Input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="col-span-3"
            placeholder="Ananth"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="lastName" className="text-right">
            Last Name
          </Label>
          <Input
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="col-span-3"
            placeholder="Kumar"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="email" className="text-right">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="col-span-3"
            placeholder="ananth.k@example.com"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="phone" className="text-right">
            Phone
          </Label>
          <Input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="col-span-3"
            placeholder="9840012345"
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
            Add Client
          </Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );
}