import { Inter } from 'next/font/google';
import './globals.css';
import AuthProvider from './components/AuthProvider';
import { ThemeProvider } from './components/ThemeProvider';
import { Toaster } from '@/components/ui/sonner'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata = {

  title: 'FutureStore App',
  description: 'A simple app with Next.js and NextAuth.js',

};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>

        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            {children}
            <Toaster position="top-center" richColors />
          </AuthProvider>
        </ThemeProvider>
        
      </body>
    </html>
  );
}