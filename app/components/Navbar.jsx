'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button'; 
import { ThemeToggle } from './ThemeToggle';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b bg-background sticky top-0 z-50">

      <div className="container mx-auto flex justify-between items-center p-4">

        <Link href="/" className="text-xl font-bold tracking-tight">
          FutureStore
        </Link>


        <div className="flex items-center gap-2 md:gap-4">
          
          <Button variant="ghost" asChild>
            <Link href="/products">Products</Link>
          </Button>

          {session ? (
            <>

              <Button variant="ghost" asChild>
                <Link href="/dashboard/add-product">Dashboard</Link>
              </Button>

              <Button onClick={() => signOut()} variant="destructive">
                Logout
              </Button>

            </>
          ) : (
            <Button onClick={() => signIn('google')}>Login</Button>
          )}
          <ThemeToggle />
        </div>

      </div>


    </nav>

  );
}