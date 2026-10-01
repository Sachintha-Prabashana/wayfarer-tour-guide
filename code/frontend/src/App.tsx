import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './config/queryClient';
import { AppRouter } from './routes/AppRouter';
import { CurrencyProvider } from './context/CurrencyProvider';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CurrencyProvider>
        <AppRouter />
        <Toaster position="bottom-right" richColors />
      </CurrencyProvider>
    </QueryClientProvider>
  );
}
