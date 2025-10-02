'use client';

import { useMemo, useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { CreateAppointmentDialog } from '@/components/dashboard/create-appointment-dialog';
import type { Appointment, Client } from '@/lib/mock-data';
import { mockAppointments, mockClients } from '@/lib/mock-data';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [clients] = useState<Client[]>(mockClients);

  const handleAppointmentCreate = (newAppointment: Appointment) => {
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const appointmentsWithClientNames = useMemo(() => {
    const clientMap = new Map(clients.map((c) => [c.id, `${c.firstName} ${c.lastName}`]));
    return appointments.map((apt) => ({
      ...apt,
      clientName: clientMap.get(apt.clientId) || 'Unknown Client',
    })).sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  }, [appointments, clients]);

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Appointments</CardTitle>
              <CardDescription>
                Manage your schedule and view upcoming appointments.
              </CardDescription>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                  <PlusCircle className="h-4 w-4" />
                  New Appointment
                </Button>
              </DialogTrigger>
              <CreateAppointmentDialog
                clients={clients}
                onAppointmentCreate={handleAppointmentCreate}
              />
            </Dialog>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointmentsWithClientNames.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center">
                      No appointments found.
                    </TableCell>
                  </TableRow>
                ) : (
                  appointmentsWithClientNames.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell className="font-medium">
                        {appointment.clientName}
                      </TableCell>
                      <TableCell>{appointment.serviceId}</TableCell>
                      <TableCell>
                        {new Date(appointment.startTime).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            appointment.status === 'confirmed'
                              ? 'default'
                              : 'secondary'
                          }
                          className={
                            appointment.status === 'confirmed'
                              ? 'bg-green-500/20 text-green-700 hover:bg-green-500/30'
                              : appointment.status === 'pending'
                              ? 'bg-yellow-500/20 text-yellow-700 hover:bg-yellow-500/30'
                              : ''
                          }
                        >
                          {appointment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={new Date()}
              className="rounded-md"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
