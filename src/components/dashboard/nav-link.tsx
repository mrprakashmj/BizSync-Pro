'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarMenuButton } from '@/components/ui/sidebar';
import type { ComponentProps } from 'react';

type NavLinkProps = ComponentProps<typeof SidebarMenuButton> & {
  href: string;
};

export function NavLink({ href, children, ...props }: NavLinkProps) {
  const pathname = usePathname();
  // For nested routes, e.g. /dashboard/clients/123 should highlight /dashboard/clients
  const isActive =
    href === '/dashboard'
      ? pathname === href
      : pathname.startsWith(href);

  return (
    <SidebarMenuButton asChild isActive={isActive} {...props}>
      <Link href={href}>{children}</Link>
    </SidebarMenuButton>
  );
}
