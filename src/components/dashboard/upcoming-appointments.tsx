'use client';

import { useMemo } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  useCollection,
  useFirestore,
  useUser,
  useMemoFirebase,
} from '@/firebase';
import type { Appointment, Client } from '@/lib/mock-data';
import { collection } from 'firebase/firestore';

export function UpcomingAppointments() {
  const { user } = useUser();
  const firestore = useFirestore();

  const appointmentsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'tenants', 'tenant-1', 'appointments');
  }, [firestore, user]);

  const clientsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'tenants', 'tenant-1', 'clients');
  }, [firestore, user]);

  const { data: appointments, isLoading: isLoadingAppointments } =
    useCollection<Appointment>(appointmentsQuery);
  const { data: clients, isLoading: isLoadingClients } =
    useCollection<Client>(clientsQuery);

  const upcomingAppointments = useMemo(() => {
    if (!appointments || !clients) return [];
    const clientMap = new Map(
      clients.map((c) => [
        c.id,
        {
          name: `${c.firstName} ${c.lastName}`,
          avatarUrl: c.logoUrl,
        },
      ])
    );
    return appointments.map((apt) => ({
      ...apt,
      clientName: clientMap.get(apt.clientId)?.name || 'Unknown Client',
      avatarUrl:
        clientMap.get(apt.clientId)?.avatarUrl ||
        'https://picsum.photos/seed/default-avatar/40/40',
    }));
  }, [appointments, clients]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>
          {isLoadingAppointments
            ? 'Loading...'
            : `You have ${upcomingAppointments.length} appointments today.`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {isLoadingAppointments || isLoadingClients ? (
            <p>Loading appointments...</p>
          ) : (
            upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center">
                <Avatar className="h-9 w-9">
                  <AvatarImage
                    src={appointment.avatarUrl}
                    alt="Avatar"
                    data-ai-hint="person portrait"
                  />
                  <AvatarFallback>
                    {appointment.clientName?.charAt(0) || 'N'}
                  </AvatarFallback>
                </Avatar>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {appointment.clientName}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {appointment.serviceId}
                  </p>
                </div>
                <div className="ml-auto font-medium">
                  {new Date(appointment.startTime).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
