'use client';

import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { CreateClientDialog } from '@/components/dashboard/create-client-dialog';
import type { Client } from '@/lib/mock-data';
import { mockClients } from '@/lib/mock-data';


export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(mockClients);

  const handleClientCreate = (newClient: Omit<Client, 'id' | 'tenantId' | 'logoUrl'>) => {
    const clientToAdd: Client = {
      ...newClient,
      id: `client-${Math.random().toString(36).substr(2, 9)}`,
      tenantId: 'tenant-1', // Mock tenantId
      logoUrl: `https://picsum.photos/seed/${Math.random()}/40/40`,
    };
    setClients((prev) => [...prev, clientToAdd]);
  };


  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Clients</CardTitle>
            <CardDescription>
              Manage your clients and view their booking history.
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <Input placeholder="Search clients..." className="w-64" />
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-1">
                  <PlusCircle className="h-4 w-4" />
                  Add Client
                </Button>
              </DialogTrigger>
              <CreateClientDialog onClientCreate={handleClientCreate} />
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Total Spent</TableHead>
              <TableHead>Last Appointment</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No clients found.
                </TableCell>
              </TableRow>
            ) : (
              clients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage
                          src={client.logoUrl}
                          alt={`${client.firstName} ${client.lastName}`}
                          data-ai-hint="person portrait"
                        />
                        <AvatarFallback>
                          {client.firstName.charAt(0)}
                          {client.lastName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div>
                          {client.firstName} {client.lastName}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {client.email}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{client.phone}</TableCell>
                  <TableCell>
                    ₹0.00
                  </TableCell>
                  <TableCell>N/A</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}