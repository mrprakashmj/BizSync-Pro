import Link from 'next/link';
import Image from 'next/image';
import {
  BarChart2,
  Calendar,
  Sparkles,
  Users,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import placeholderImages from '@/lib/placeholder-images.json';

const featureList = [
  {
    icon: <Calendar className="h-8 w-8 text-primary" />,
    title: 'Smart Scheduling',
    description: 'Customizable booking pages and real-time availability sync.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Client Management',
    description: 'Centralized database with detailed client profiles and history.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Workflows',
    description: 'Automate follow-ups and personalized messages with generative AI.',
  },
  {
    icon: <BarChart2 className="h-8 w-8 text-primary" />,
    title: 'Insightful Analytics',
    description: 'Track revenue, appointments, and client retention at a glance.',
  },
];

export default function Home() {
  const heroImage = placeholderImages.placeholderImages.find(
    (p) => p.id === 'hero-dashboard'
  );

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 flex h-16 items-center border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
        <Logo />
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            className="text-sm font-medium underline-offset-4 hover:underline"
            href="#features"
          >
            Features
          </Link>
          <Button asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full bg-card py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    The All-in-One Platform for Your Service Business
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    BizSync Pro streamlines your scheduling, client management,
                    and communication, so you can focus on what you do best.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/dashboard">Get Started Free</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/dashboard">View Demo</Link>
                  </Button>
                </div>
              </div>
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  width={600}
                  height={400}
                  alt={heroImage.description}
                  data-ai-hint={heroImage.imageHint}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                />
              )}
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Everything You Need to Succeed
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From intelligent scheduling to powerful analytics, BizSync Pro
                  is designed to help your business thrive in the digital age.
                </p>
              </div>
            </div>
            <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4">
              {featureList.map((feature) => (
                <div key={feature.title} className="grid gap-4 text-center">
                  {feature.icon}
                  <h3 className="font-headline text-xl font-bold">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 BizSync Pro. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:ml-auto sm:gap-6">
          <Link
            className="text-xs underline-offset-4 hover:underline"
            href="#"
          >
            Terms of Service
          </Link>
          <Link
            className="text-xs underline-offset-4 hover:underline"
            href="#"
          >
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
