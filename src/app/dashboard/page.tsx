import { BarChartBig, Calendar, DollarSign, Users } from 'lucide-react';

import { RevenueChart } from '@/components/dashboard/revenue-chart';
import { StatCard } from '@/components/dashboard/stat-card';
import { UpcomingAppointments } from '@/components/dashboard/upcoming-appointments';

export default function DashboardPage() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value="₹3,750,231.89"
          icon={DollarSign}
          description="+20.1% from last month"
        />
        <StatCard
          title="New Clients"
          value="+23"
          icon={Users}
          description="+12.2% from last month"
        />
        <StatCard
          title="Appointments"
          value="1,204"
          icon={Calendar}
          description="+5.1% from last month"
        />
        <StatCard
          title="Client Retention"
          value="82%"
          icon={BarChartBig}
          description="+2% from last month"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div className="flex flex-col">
          <UpcomingAppointments />
        </div>
      </div>
    </>
  );
}
