'use client';

import { queryClient } from '@/lib/queryclient';
import { QueryClientProvider } from '@tanstack/react-query';


export function Providers({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}