import { BriefcaseBusiness } from 'lucide-react';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2 text-primary ${className}`}
    >
      <BriefcaseBusiness className="h-7 w-7" />
      <span className="text-xl font-bold font-headline">
        BizSync Pro
      </span>
    </Link>
  );
}
