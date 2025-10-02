import {
  Bell,
  Calendar,
  Home,
  LifeBuoy,
  LogOut,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { NavLink } from '@/components/dashboard/nav-link';
import { Logo } from '@/components/logo';
import placeholderImages from '@/lib/placeholder-images.json';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <NavLink href="/dashboard" tooltip="Dashboard">
                <Home />
                Dashboard
              </NavLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavLink href="/dashboard/appointments" tooltip="Appointments">
                <Calendar />
                Appointments
              </NavLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavLink href="/dashboard/clients" tooltip="Clients">
                <Users />
                Clients
              </NavLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavLink href="/dashboard/workflows" tooltip="AI Workflows">
                <Sparkles />
                AI Workflows
              </NavLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavLink href="/dashboard/settings" tooltip="Settings">
                <Settings />
                Settings
              </NavLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <NavLink href="#" tooltip="Support">
                <LifeBuoy />
                Support
              </NavLink>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <NavLink href="/" tooltip="Log Out">
                <LogOut />
                Log Out
              </NavLink>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="w-full flex-1">
            {/* Can add breadcrumbs or search here */}
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <UserMenu />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function UserMenu() {
  const userAvatar = placeholderImages.placeholderImages.find(
    (p) => p.id === 'user-avatar'
  );
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="icon" className="rounded-full">
          <Avatar className="h-8 w-8">
            {userAvatar && (
              <AvatarImage
                src={userAvatar.imageUrl}
                alt="User"
                data-ai-hint={userAvatar.imageHint}
              />
            )}
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <span className="sr-only">Toggle user menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Settings</DropdownMenuItem>
        <DropdownMenuItem>Support</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Logout</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
