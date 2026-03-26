import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { ToastContainer } from '@/components/ui/toast';
import { useAuthInit } from '@/hook/useAuthInit';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  useAuthInit
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        {children}
        <ToastContainer/>
      </body>
    </html>
  );
}
