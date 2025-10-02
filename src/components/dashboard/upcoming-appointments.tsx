'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockAppointments, mockClients } from '@/lib/mock-data';

function getClientAvatar(clientName: string) {
  if (!clientName) {
    return 'https://picsum.photos/seed/default-avatar/40/40';
  }
  const client = mockClients.find((c) => c.name === clientName);
  return client
    ? client.avatarUrl
    : `https://picsum.photos/seed/${clientName}/40/40`;
}

export function UpcomingAppointments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>
          You have {mockAppointments.length} appointments today.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAppointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={getClientAvatar(appointment.clientName)}
                  alt="Avatar"
                  data-ai-hint="person portrait"
                />
                <AvatarFallback>
                  {appointment.clientName ? appointment.clientName.charAt(0) : 'N'}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {appointment.clientName || 'New Client'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {appointment.service}
                </p>
              </div>
              <div className="ml-auto font-medium">{appointment.time}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
